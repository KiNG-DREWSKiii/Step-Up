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
    url=base+"phase-11/"
    p.goto(base+"index.html")
    p.evaluate("""()=>{
        localStorage.setItem("preview10:initialized","1")
        localStorage.setItem("preview10:stepup-active","B:")
        localStorage.setItem("preview10:B:stepup-semester-v1",JSON.stringify({year:'Year 3',theme:'dark',goal:7,courses:['Calculus II'],days:{},sessions:[],units:{}}))
    }""")
    key="localStorage.getItem('preview10:B:stepup-semester-v1')"
    original=p.evaluate(key)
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
    trail=p.locator(".trail").inner_text()
    click(".concept-link")
    click('[data-act="study:fractions"]')
    click("#bookmark")
    click("#nextSlide")
    p.locator("#parameter").press("ArrowRight")
    click("#play")
    expect(p.locator("#position")).to_have_value("50")
    refresh()
    expect(p.locator("#parameter")).to_have_value("5")
    expect(p.locator("#bookmark")).to_have_attribute("aria-pressed","true")
    click("#replay")
    expect(p.locator("#position")).to_have_value("0")
    click("#prevSlide")
    click('[data-act="study:factor"]')
    expect(p.locator('.deck')).to_contain_text("Recover factors")
    click('#problemReturn')
    expect(p.locator('#response input')).to_have_value("3+")
    assert p.locator(".trail").inner_text()==trail
    expect(p.locator('.feedback strong')).to_contain_text('Hint 1')
    assert p.evaluate("StepUp.semester.p.practice.conceptUsed && StepUp.semester.p.practice.seed===7")
    click('.concept-link')
    click('[data-act="example:fractions"]')
    expect(p.locator(".derivation li")).to_have_count(1)
    click("#nextSlide")
    click("#nextSlide")
    expect(p.locator(".derivation li")).to_have_count(3)
    click("#nextSlide")
    p.fill("#knowledge input","1")
    click("#knowledge button")
    expect(p.locator("#remedy")).to_contain_text("Recover factors")
    p.fill("#knowledge input","4")
    click("#knowledge button")
    expect(p.locator("#responseNote")).to_contain_text("Correct")
    click("#nextSlide")
    click(".slide .primary")
    expect(p.locator("#studio")).to_contain_text("Independent Practice")
    assert not p.evaluate("StepUp.semester.p.practice.conceptUsed")
    click('nav [data-act="nav:progress"]')
    click('[data-act="nav:skills"]')
    expect(p.locator("#app")).to_contain_text("Check passed")
    expect(p.locator("#app")).to_contain_text("Assisted practice")
    expect(p.locator("#app")).not_to_contain_text("Demonstrated independently")
    click('[data-act^="lesson:fractions:"]')
    method,values=p.evaluate("""()=>{
        const s=StepUp.studio.capture().session;
        return [s.ex.methods[0],s.ex.paths[0].map(step=>step.answer)]
    }""")
    p.get_by_text(method,exact=True).click()
    click("[data-p=next]")
    for v in values:
        p.fill("#response input",v)
        click("#response button")
        click("[data-p=next]")
    expect(p.locator("#studio")).to_contain_text("Practice complete")
    click('nav [data-act="nav:progress"]')
    click('[data-act="nav:skills"]')
    expect(p.locator("#app")).to_contain_text("Demonstrated independently")
    expect(p.locator("#app")).not_to_contain_text("Repeated independently after 24h")
    click('[data-act="nav:goals"]')
    p.select_option("#pathChoice","1")
    click(".road input")
    click('.road [data-act="study:recursive"]')
    slide("Explore")
    expect(p.locator(".trace")).to_contain_text("call T")
    if browser.browser_type.name=="chromium":
        p.wait_for_function("navigator.serviceWorker.controller!==null")
        ctx.set_offline(True)
        refresh()
        expect(p.locator(".trace")).to_contain_text("call T")
        ctx.set_offline(False)
        p.emulate_media(reduced_motion="no-preference")
        click("#replay")
        expect(p.locator("#play")).to_have_text("Pause")
        click("#play")
        expect(p.locator("#play")).to_have_text("Play")
        for w in (320,768,1280):
            p.set_viewport_size({"width":w,"height":800})
            for item in ("gradient","binomial","phase","indexing","schedule","search"):
                p.goto(url+"#/study/"+item)
                slide("Explore")
                assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),(w,item)
    click('nav [data-act="nav:practice"]')
    click('[data-p=page][data-value=Rated]')
    click('[data-p=rank]')
    p.goto(url+"#/study/chain")
    expect(p.locator("#leaveRating")).to_be_visible()
    assert p.locator(".deck").count()==0
    click("#leaveRating")
    expect(p.locator(".deck")).to_be_visible()
    assert p.evaluate("!StepUp.ratings.local.active")
    if browser.browser_type.name=="chromium":
        ctx.set_offline(True)
        p.set_viewport_size({"width":320,"height":800})
        for item in p.evaluate("StepUp.library.modules.map(m=>m.id)"):
            p.goto(url+"#/study/"+item)
            expect(p.locator(".deck h1")).to_have_text(p.evaluate("id=>StepUp.lessons.get(id).title",item))
            # Exercise all slides at the narrowest width, including every formula.
            p.evaluate("""()=>{
              const count=document.querySelectorAll('.chapters button').length
              for(let i=0;i<count;i++){
                document.querySelectorAll('.chapters button')[i].click()
                if(document.documentElement.scrollWidth>innerWidth)throw Error(location.hash+" slide "+i)
              }
            }""")
        ctx.set_offline(False)
    assert original==p.evaluate(key)
    assert not errors,errors
    ctx.close()

with tempfile.TemporaryDirectory() as tmp,sync_playwright() as pw:
    dest=Path(tmp)/"phase-11"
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
        print(engine,"guest migration, assistance, nested return, teaching and independent transfer passed")
