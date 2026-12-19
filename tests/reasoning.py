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
    url=base+"phase-14/"
    p.goto(base+"index.html")
    p.evaluate("""()=>{
        localStorage.setItem("preview13:initialized","1")
        localStorage.setItem("preview13:stepup-active","B:")
        localStorage.setItem("preview13:B:stepup-semester-v1",JSON.stringify({year:'Year 3',theme:'dark',goal:7,courses:['Calculus II'],days:{},instruction:{heap:{slide:1}},applications:{calibrate:2},sessions:[],units:{}}))
    }""")
    key_store="localStorage.getItem('preview13:B:stepup-semester-v1')"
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
    p.goto(url+"#/study/chain")
    slide("Rule")
    p.press(".inspector > summary","Enter")
    p.locator(".inspector details summary").first.press("Space")
    click('.inspector [open] [data-act="study:tangent"]')
    expect(p).to_have_url(url+"#/study/tangent")
    click("#goBack")
    expect(p.locator(".inspector")).to_be_visible()
    for mode in ("Guided","Independent"):
        p.goto(url+"#/problem/chain/7/"+mode+"%20Practice")
        p.wait_for_function("m=>document.body.innerText.includes(m+' Practice')",arg=mode)
        expect(p.locator(".inspector")).to_have_count(int(mode=="Guided"))
    p.goto(url+"#/goals")
    p.select_option("#pathChoice","14")
    click('.road [data-act="study:logic"]')
    before=p.evaluate("JSON.stringify(StepUp.semester.p.sessions)")
    for task in p.evaluate("StepUp.reasoning.proofs"):
        p.goto(url+"#/study/"+task["lesson"])
        slide("Check")
        for i,(_,steps) in enumerate(task["routes"]):
            if i: p.select_option(".argument select",str(i))
            for j,(_,_,right,wrong,why) in enumerate(steps):
                choices=p.locator(".claims")
                choices.get_by_text(wrong,exact=True).click()
                expect(p.locator(".argument [role=status]")).to_contain_text(why)
                expect(p.locator(".claim")).to_have_count(j)
                choices.get_by_text(right,exact=True).press("Enter")
                if j==0:
                    p.reload()
                    if len(task["routes"])>1:
                        p.select_option(".argument select",str(1-i))
                        expect(p.locator(".claim")).to_have_count(len(task["routes"][0][1]) if i else 0)
                        p.select_option(".argument select",str(i))
                expect(p.locator(".claim")).to_have_count(j+1)
                assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
            expect(p.locator(".argument h3")).to_have_text("Argument complete")
    assert p.evaluate("JSON.stringify(StepUp.semester.p.sessions)")==before
    assert original==p.evaluate(key_store)
    assert not errors,errors
    ctx.close()

with tempfile.TemporaryDirectory() as tmp,sync_playwright() as pw:
    dest=Path(tmp)/"phase-14"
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
        print(engine,"guest migration, inspection, prerequisite return, assessment isolation and proof routes passed")
