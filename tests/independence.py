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
    url=base+"phase-15/"
    p.goto(base+"index.html")
    p.evaluate("""()=>{
        localStorage.setItem("preview14:initialized","1")
        localStorage.setItem("preview14:stepup-active","B:")
        localStorage.setItem("preview14:B:stepup-semester-v1",JSON.stringify({year:'Year 3',theme:'dark',goal:7,courses:['Calculus II'],days:{},instruction:{heap:{slide:1}},applications:{calibrate:2},sessions:[],units:{}}))
    }""")
    key_store="localStorage.getItem('preview14:B:stepup-semester-v1')"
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
    def fits():
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    def study(id,chapter):
        p.goto(url+"#/study/"+id)
        expect(p.locator(".deck h1")).to_have_text(p.evaluate("id=>StepUp.lessons.get(id).title",id))
        slide(chapter)
    study("optimum","Rule")
    p.get_by_text("Another perspective",exact=True).press("Enter")
    expect(p.locator(".thinking")).to_contain_text("What stays fixed")
    fits()
    slide("Apply")
    click('[data-act$=":plan"]')
    expect(p.locator("#thinking")).to_be_visible()
    expect(p.locator("[data-p=answer]")).to_have_count(0)
    p.fill("#thinking","Equal costs by AM–GM")
    click("#build")
    steps=p.evaluate("StepUp.independence.plans.optimize[1]")
    p.get_by_text(steps[0],exact=True).click()
    p.reload()
    if not p.locator("#thinking").count():click('[data-act=resume]')
    expect(p.locator("#thinking")).to_have_value("Equal costs by AM–GM")
    for step in steps[1:]:p.get_by_text(step,exact=True).click()
    click("#verifyPlan")
    click("[data-p=next]")
    assert p.evaluate("StepUp.studio.capture().session.route===1")
    for answer in p.evaluate("StepUp.studio.capture().session.ex.paths[1].map(m=>m.answer)"):
        p.fill("#response input",answer)
        p.press("#response input","Enter")
        click("[data-p=next]")
    expect(p.locator("#studio")).to_contain_text("Practice complete")
    assert p.evaluate("StepUp.semester.p.sessions.at(-1).planFirst && StepUp.semester.p.sessions.at(-1).recognized===0")
    p.get_by_text("Compare my plan",exact=True).click()
    fits()
    p.goto(url+"#/problem/ohm/12/Guided%20Practice")
    click("#reconstruct")
    p.get_by_text(p.evaluate("StepUp.practice.generate('ohm',12).methods[0]"),exact=True).click()
    click("[data-p=next]")
    expect(p.locator("#response input")).to_be_visible()
    click("#scaffold")
    expect(p.locator("[data-p=answer]")).to_have_count(3)
    study("logic","Check")
    click("#cover")
    expect(p.locator(".claims")).to_be_hidden()
    p.fill("#justify","An odd integer has remainder 1.")
    p.reload()
    expect(p.locator("#justify")).to_have_value("An odd integer has remainder 1.")
    click("#cover")
    right=p.evaluate("StepUp.reasoning.proofs.find(t=>t.lesson==='logic').routes[0][1][0][2]")
    p.locator(".claims").get_by_text(right,exact=True).click()
    expect(p.locator(".claim")).to_contain_text("ungraded")
    expect(p.locator(".claims")).to_be_hidden()
    study("signs","Check")
    p.fill("#knowledge input","3")
    click("#knowledge button")
    expect(p.locator("#responseNote")).to_contain_text("Correct")
    p.evaluate("()=>{const t=Date.now()+86400001;Date.now=()=>t}")
    click(".thinking summary")
    expect(p.locator(".thinking")).to_contain_text("Delayed check")
    p.fill(".thinking input","5")
    click(".thinking button")
    expect(p.locator(".thinking")).to_contain_text("Correct on the first attempt")
    p.goto(url+"#/transfer")
    cases=p.evaluate("StepUp.contexts")
    for i,case in enumerate(cases):
        box=p.locator(".thinking").nth(i)
        box.locator("summary").click()
        box.locator("select").select_option(label="No")
        box.locator("textarea").fill("I transformed the domain.")
        if i==0:
            box.locator("input").fill("-100")
            box.locator("button").click()
            expect(box).to_contain_text("retry")
        box.locator("input").fill(case["answer"])
        box.locator("button").click()
        expect(box).to_contain_text("First attempt missed" if i==0 else "Correct on the first attempt")
        fits()
    p.goto(url+"#/pilot")
    p.get_by_text("Reasoning and fresh checks",exact=True).click()
    expect(p.locator(".thinking")).to_contain_text("Cross-disciplinary · reported unfamiliar · 4 / 5")
    assert original==p.evaluate(key_store)
    assert not errors,errors
    ctx.close()

with tempfile.TemporaryDirectory() as tmp,sync_playwright() as pw:
    dest=Path(tmp)/"phase-15"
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
        print(engine,"guest migration, planning, execution, self-review and delayed transfer checks passed")
