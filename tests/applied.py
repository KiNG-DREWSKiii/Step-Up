"""Follow the same practice and lesson routes on a static host or Pages."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os, sys, threading, tempfile, shutil

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

def journey(browser, base):
    ctx=browser.new_context(viewport={"width":375,"height":820},reduced_motion="reduce")
    p=ctx.new_page()
    p.set_default_timeout(12000)
    errors=[]
    p.on("pageerror",lambda e:errors.append(e.stack or str(e)))
    url=base+"phase-12/"
    p.goto(base+"index.html")
    p.evaluate("""()=>{
        localStorage.setItem("preview11:initialized","1")
        localStorage.setItem("preview11:stepup-active","B:")
        localStorage.setItem("preview11:B:stepup-semester-v1",JSON.stringify({year:'Year 3',theme:'dark',goal:7,courses:['Calculus II'],days:{},sessions:[],units:{}}))
    }""")
    key_store="localStorage.getItem('preview11:B:stepup-semester-v1')"
    original=p.evaluate(key_store)
    p.goto(url+"#/problem/fractions/7/Independent%20Practice")
    expect(p.locator("#studio")).to_contain_text("seed 7")
    assert p.evaluate("StepUp.semester.p.goal===7 && !StepUp.store.account")
    click=lambda selector:p.locator(selector).first.click()
    slide=lambda label:p.locator(".chapters").get_by_text(label,exact=True).click()
    def refresh():
        with p.expect_navigation():p.evaluate("location.reload()")
    method=p.evaluate("StepUp.practice.generate('fractions',7).methods[0]")
    p.get_by_text(method,exact=True).click()
    click("[data-p=next]")
    click("[data-p=hint]")
    p.fill("#response input","3+")
    click('[data-act="nav:reference"]')
    p.fill("#lookup","PFD")
    click("#articles summary")
    click('#articles [data-act="study:fractions"]')
    click("#problemReturn")
    expect(p.locator("#response input")).to_have_value("3+")
    assert p.evaluate("StepUp.semester.p.practice.conceptUsed")
    p.goto(url+"#/goals")
    click('.road [data-act="study:fit"]')
    click('[data-act="study:variance"]')
    expect(p.locator(".deck h1")).to_contain_text("spread")
    p.goto(url+"#/project/calibrate")
    before=p.evaluate("JSON.stringify(StepUp.semester.p.sessions.map(s=>[s.id,s.mode,s.seed,s.moves,s.done]))")
    expect(p.locator("#experiment")).to_be_visible()
    p.eval_on_selector("#parameter","e=>{e.value=15;e.dispatchEvent(new Event('input'))}")
    expect(p.locator("#finding")).to_contain_text("minimum")
    if browser.browser_type.name=="chromium":
        p.evaluate("navigator.serviceWorker.ready.then(()=>true)")
        p.wait_for_function("!!navigator.serviceWorker.controller")
        ctx.set_offline(True)
    p.set_viewport_size({"width":320,"height":780})
    def submit(value):
        p.fill("#answer",str(value))
        p.press("#answer","Enter")
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
    submit(0)
    expect(p.locator("#checkpoint")).to_contain_text("Multiply")
    submit(3)
    refresh()
    expect(p.locator("#parameter")).to_have_value("15")
    for key,answers in [("calibrate",[1.5,6,.5]),("timer",[.5,4,2.77,1.5]),("sort",[4,1,5,6]),("filter",[4,.5,4,1])]:
        p.goto(url+"#/project/"+key)
        expect(p.locator("#answer")).to_be_visible()
        for value in answers:submit(value)
        expect(p.locator("#checkpoint")).to_contain_text("Project complete")
    click('[data-act="nav:projects"]')
    click('[data-act="nav:transfer"]')
    for i,t in enumerate(p.evaluate("StepUp.applied.transfers")):
        p.select_option("#app select",label=t["method"])
        if not i:submit(-100)
        submit(t["key"])
        click("#another")
    expect(p.locator("#app")).to_contain_text("4 correct first time")
    assert p.evaluate("JSON.stringify(StepUp.semester.p.sessions.map(s=>[s.id,s.mode,s.seed,s.moves,s.done]))")==before,before
    p.goto(url+"#/reference")
    p.fill("#lookup","BFS")
    expect(p.locator("#articles")).to_contain_text("Explore a graph")
    assert original==p.evaluate(key_store)
    assert not errors,errors
    ctx.close()

with tempfile.TemporaryDirectory() as tmp,sync_playwright() as pw:
    dest=Path(tmp)/"phase-12"
    shutil.copytree("src",dest/"src")
    for f in ("index.html","offline.js"):shutil.copy(f,dest)
    (Path(tmp)/"index.html").write_text("<title>Migration</title>")
    with ThreadingHTTPServer(("127.0.0.1",0),lambda *args:Quiet(*args,directory=tmp)) as server:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        engine=os.getenv("ENGINE","chromium")
        browser=getattr(pw,engine).launch(executable_path=os.getenv("CHROMIUM") if engine=="chromium" else None)
        journey(browser,sys.argv[1] if len(sys.argv)>1 else f"http://127.0.0.1:{server.server_port}/")
        browser.close()
        server.shutdown()
        print(engine,"guest migration, reference, projects and transfer passed")
