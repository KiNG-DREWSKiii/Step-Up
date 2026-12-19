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
    url=base+"phase-13/"
    p.goto(base+"index.html")
    p.evaluate("""()=>{
        localStorage.setItem("preview12:initialized","1")
        localStorage.setItem("preview12:stepup-active","B:")
        localStorage.setItem("preview12:B:stepup-semester-v1",JSON.stringify({year:'Year 3',theme:'dark',goal:7,courses:['Calculus II'],days:{},instruction:{heap:{slide:1}},applications:{calibrate:2},sessions:[],units:{}}))
    }""")
    key_store="localStorage.getItem('preview12:B:stepup-semester-v1')"
    original=p.evaluate(key_store)
    p.goto(url+"#/study/heap")
    click=lambda selector:p.locator(selector).first.click()
    slide=lambda label:p.locator(".chapters").get_by_text(label,exact=True).click()
    expect(p.locator(".slide")).to_contain_text("Why it works")
    assert p.evaluate("StepUp.semester.p.goal===7 && StepUp.semester.p.applications.calibrate===2 && !StepUp.store.account")
    if browser.browser_type.name=="chromium":
        p.wait_for_function("navigator.serviceWorker.controller!==null")
        ctx.set_offline(True)
    p.set_viewport_size({"width":320,"height":780})
    p.goto(url+"#/goals")
    p.select_option("#pathChoice","8")
    click('.road [data-act="study:limit"]')
    click('[data-act="study:bounds"]')
    slide("Check")
    p.fill("#knowledge input","4")
    click("#knowledge button")
    expect(p.locator("#responseNote")).to_contain_text("Correct")
    click("#otherForm")
    expect(p.locator("#responseNote")).not_to_contain_text("Previously")
    p.fill("#knowledge input","14")
    click("#knowledge button")
    expect(p.locator("#responseNote")).to_contain_text("Correct")
    p.reload()
    expect(p.locator("#knowledge")).to_contain_text("which input")
    p.goto(url+"#/study/branch")
    slide("Explore")
    click("#experiment summary")
    p.fill("#forecast","3")
    p.eval_on_selector("#position","e=>{e.value=100;e.dispatchEvent(new Event('input'))}")
    p.fill("#explain","3 true, 3 false")
    click("#experiment details details summary")
    expect(p.locator("#finding")).to_contain_text("subtract")
    slide("Check")
    p.fill("#proof","Each visit has exactly one branch.")
    slide("Apply")
    click('.slide [data-act$="Independent Practice"]')
    expect(p.locator("#studio")).to_be_visible()
    assert p.evaluate("StepUp.studio.capture().session.ex.id==='branch'")
    for project in p.evaluate("StepUp.applied.projects.slice(4)"):
        p.goto(url+"#/project/"+project["id"])
        expect(p.locator("#checkpoint")).to_be_visible()
        for q,a,_,_ in project["steps"]:
            expect(p.locator("#checkpoint")).to_contain_text(q)
            p.fill("#answer",str(a))
            p.press("#answer","Enter")
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),project["id"]
        expect(p.locator("#checkpoint")).to_contain_text("Project complete")
    assert original==p.evaluate(key_store)
    assert not errors,errors
    ctx.close()

with tempfile.TemporaryDirectory() as tmp,sync_playwright() as pw:
    dest=Path(tmp)/"phase-13"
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
        print(engine,"guest migration, saved slide, alternate checks, experiments and new projects passed")
