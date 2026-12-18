"""Serve only the versioned public files and exercise guest recovery and offline restart."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import tempfile, shutil, threading, os, json


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass


with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    target=Path(tmp)/"phase-9"
    shutil.copytree("src",target/"src")
    for file in ("offline.js","index.html"):
        shutil.copy(file,target)
    with ThreadingHTTPServer(("127.0.0.1",0),lambda *args: Quiet(*args,directory=tmp)) as server:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        url=f"http://127.0.0.1:{server.server_port}/phase-9/"
        browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
        ctx=browser.new_context(reduced_motion="reduce",viewport={"width":320,"height":800})
        p=ctx.new_page()
        p.set_default_timeout(6000)
        errors=[]
        p.on("pageerror",lambda e:errors.append(str(e)))
        p.goto(url+"index.html")
        p.evaluate("""()=>{
          localStorage.clear()
          localStorage.setItem('preview8:initialized','1')
          localStorage.setItem('preview8:stepup-semester-v1',JSON.stringify({courses:['Calculus II'],year:'Year 4',theme:'dark',goal:5,days:{},sessions:[],units:{}}))
        }""")
        p.goto(url)
        expect(p.locator("html")).to_have_attribute("data-theme","dark")
        p.wait_for_function("navigator.serviceWorker.controller!==null")
        p.click("#accumulate summary")
        p.click("[data-play]")
        expect(p.locator(".transport input")).to_have_value("100")
        p.wait_for_timeout(180)
        expect(p.locator(".transport input")).to_have_value("100")
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        p.click('[data-act="lesson:substitution:0"]')
        for layer in ("Observe","Recognize","Reason","Execute"):
            p.click("[data-p=hint]")
            expect(p.locator("#studio .feedback strong")).to_contain_text(layer)
        assert p.locator("[data-p=hint]").count()==0
        p.click(".report summary")
        with p.expect_download() as dl:
            p.click("[data-report]")
        report=json.loads(dl.value.path().read_text())
        assert report["id"]=="substitution" and "snapshot" not in report
        p.click('nav [data-act="nav:profile"]')
        assert p.locator("#cloud button").count()==0
        with p.expect_download() as dl:
            p.click("#export")
        path=dl.value.path()
        p.click("#theme")
        p.click("details:has(input[type=file]) summary")
        p.on("dialog",lambda d:d.accept())
        p.set_input_files("input[type=file]",str(path))
        p.wait_for_function("localStorage.getItem('preview9:stepup-active')==='A:'")
        p.wait_for_load_state()
        expect(p.locator("html")).to_have_attribute("data-theme","dark")
        assert p.evaluate("""async()=>{const db=await new Promise(ok=>{const req=indexedDB.open('preview9:stepup-progress');req.onsuccess=()=>ok(req.result)})
        return new Promise(ok=>{const req=db.transaction('snapshots').objectStore('snapshots').get('latest');req.onsuccess=()=>ok(req.result.records['stepup-semester-v1'].year==='Year 4')})}""")
        ctx.set_offline(True)
        p.reload()
        p.click("[data-act=resume]")
        expect(p.locator("#studio")).to_contain_text("Hint 4")
        ctx.set_offline(False)
        p.emulate_media(reduced_motion="no-preference")
        p.evaluate("StepUp.renderPractice(null,{a:'lesson',v:'harmonics:0:Independent Practice'})")
        p.click(".motion summary")
        p.click(".motion [data-play]")
        p.wait_for_function("document.querySelector('.motion input').valueAsNumber>20")
        p.click(".motion [data-play]")
        assert p.evaluate("StepUp.semester.p.practice.usedTool")
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        p.click(".motion [data-reset]")
        expect(p.locator(".motion input")).to_have_value("0")
        p.click('nav [data-act="nav:profile"]')
        p.click("details:has(input[type=file]) summary")
        p.set_input_files("input[type=file]",{"name":"invalid.json","mimeType":"application/json","buffer":b'{"snapshot":{}}'})
        expect(p.locator("details:has(input[type=file]) [role=status]")).to_contain_text("Choose a Step Up")
        p.click("details:has(input[type=file]) button")
        p.wait_for_function("localStorage.getItem('preview9:stepup-active')==='B:'")
        expect(p.locator('[data-act=resume]')).to_be_visible()
        blocked=browser.new_page()
        blocked.add_init_script("for(const k of ['localStorage','indexedDB']) Object.defineProperty(window,k,{get(){throw Error('blocked')}})")
        blocked.goto(url)
        blocked.click('[data-act="lesson:substitution:0"]')
        blocked.click("[data-p=hint]")
        expect(blocked.locator("#sync")).to_contain_text("Export")
        assert not errors,errors
        browser.close()
        server.shutdown()
        print("Preview migration, four hints, guest report, reduced motion, backup, import, offline and blocked storage passed")
