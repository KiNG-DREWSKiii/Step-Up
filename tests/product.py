"""Real guest and account journeys with a disposable SQLite database."""
import os
import re
import subprocess
import tempfile
from playwright.sync_api import sync_playwright, expect

def journey(browser, url, env):
    errors = []
    def device():
        page = browser.new_page(viewport={"width": 360, "height": 820}, reduced_motion="reduce")
        page.set_default_timeout(6000)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(url)
        return page

    def fits(page):
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.locator("h1").first.inner_text()

    def go(page, view):
        page.locator(f'nav [data-act="nav:{view}"]').click()

    # Simulate a later visit without advancing the authentication server clock.
    recall = device()
    go(recall, "practice")
    recall.select_option("[data-filter=mode]", "Independent Practice")
    recall.select_option("[data-filter=topic]", "ohm")
    recall.select_option("[data-filter=seed]", "24")
    recall.click("[data-p=begin]")
    ex = recall.evaluate("() => {const e=StepUp.practice.generate('ohm',24); return [e.methods[0],e.paths[0].map(s=>s.answer)]}")
    recall.get_by_text(ex[0], exact=True).click()
    recall.click("[data-p=next]")
    for value in ex[1]:
        recall.fill("#response input", value)
        recall.click("#response button")
        recall.click("[data-p=next]")
    recall.reload()
    finish = recall.evaluate("StepUp.semester.p.sessions.at(-1).finishedAt")
    assert finish
    recall.evaluate("t=>{ Date.now=()=>t+86400000 }", finish)
    go(recall, "profile")
    recall.click('[data-act="nav:pilot"]')
    recall.click('[data-act="lesson:ohm:0:Independent Practice"]')
    expect(recall.locator("#studio")).to_contain_text("seed 0")
    expect(recall.locator("#studio")).to_contain_text("Independent Practice")
    recall.close()

    page = device()
    q = page.locator
    fits(page)
    page.evaluate("""localStorage.setItem('stepup-practice-v1',JSON.stringify({dot:{first:3,n:3,hints:0,last:Date.now()}}))""")
    page.reload()
    page.evaluate("""StepUp.mastery.record(StepUp.practice.generate('dot',0),
        {kind:'method',index:-1,route:0,right:false,help:false,error:'try again'})""")
    assert page.evaluate("StepUp.mastery.stats('dot').n===4 && StepUp.mastery.stats('dot').misses===1")
    daily=page.evaluate("StepUp.semester.daily()")
    page.reload()
    assert daily==page.evaluate("StepUp.semester.daily()")
    q("#slices").press("ArrowRight")
    expect(q("#estimate")).to_contain_text("9 slices")
    q("#theme").click()
    go(page,"profile")
    fits(page)
    q("[name=major]").select_option("Electrical Engineering")
    q("[name=career]").fill("Signal processing")
    q("#filter-courses").fill("circuit")
    q('[name=course][value="Circuits I"]').check()
    q("[name=place]").check()
    q("#semester button").click()
    expect(q('[data-hub=ratingCourse]')).to_have_value("Circuits I")
    go(page,"home")
    q(".courseLine").click()
    q('[data-act="practice:ohm"]').click()
    q("[data-p=begin]").click()
    q("[data-p=hint]").click()
    before = q("#studio").inner_text()
    page.reload()
    expect(q("html")).to_have_attribute("data-theme","dark")
    q('[data-act=resume]').click()
    assert before == q("#studio").inner_text()
    go(page,"home")
    q("#search").fill("sin² x + cos² x")
    expect(q('[data-act="practice:half-angle"]')).to_be_visible()
    go(page,"practice")
    q('[data-act="nav:rush"]').click()
    q("[name=deck]").select_option("Circuit Rush")
    q("#rush button").click()
    fits(page)
    for _ in range(10):
        q(".choice").first.click()
    expect(q("h1")).to_contain_text("/ 10 correct")
    assert page.evaluate("localStorage.getItem('stepup-assessment-v1')===null || JSON.parse(localStorage.getItem('stepup-assessment-v1')).history.length===0")
    q('[data-act="nav:rush"]').click()
    q("[name=seconds]").select_option("60")
    q("#rush button").click()
    page.evaluate("Date.now=()=>Number.MAX_SAFE_INTEGER")
    expect(q("h1")).to_contain_text("0 / 10 correct")
    page.reload()
    go(page,"profile")
    q('[data-act="nav:pilot"]').click()
    q("#consent").click()
    for i,answers in enumerate([["19/3","6","2"],["37/3","3","3"]]):
        if i:
            q("#post").click()
        for answer in answers:
            q("[name=answer]").fill(answer)
            q("[name=seen]").select_option("No")
            q("#check button").click()
        q("[name=rating]").select_option("4")
        q("#check button").click()
    expect(q(".study")).to_contain_text("3 correct of 3 reported unfamiliar")
    fits(page)

    def auth(page,name,action="signup"):
        go(page,"profile")
        page.fill("#accounts [name=name]",name)
        page.fill("#accounts [name=password]","test account fixture")
        with page.expect_navigation():
            page.click(f'#accounts [value={action}]')
        if action=="signup": expect(page.locator("html")).to_have_attribute("data-theme","light")

    auth(page,"learner")
    q("#theme").click()
    expect(q("#sync")).to_be_empty()
    other = device()
    teacher = device()
    auth(teacher,"instructor")
    subprocess.run(["node","server/start.mjs","promote","instructor"],env=env,check=True)
    teacher.reload()
    go(teacher,"profile")
    teacher.fill("[name=title]","Engineering maths")
    teacher.click("[value=room]")
    invitation = teacher.locator("#classes p").first.inner_text()
    code = re.search(r"[a-f0-9]{20}",invitation).group()
    teacher.select_option("[name=skill]","ohm")
    teacher.click("[value=assign]")
    expect(teacher.locator("#classes summary")).to_contain_text("0 submitted")
    go(page,"profile")
    q("[name=room]").fill(code)
    q("[value=join]").click()
    problem = q("#classes p").first.inner_text()
    v,r = re.findall(r"\d+",problem)
    q("[name=answer]").fill(f"{v}/{r}")
    q("[value=submit]").click()
    expect(q("#classes")).to_contain_text("Submitted")
    fits(page)
    teacher.click("[value=classes]")
    expect(teacher.locator("#classes summary")).to_contain_text("1 correct")
    auth(other,"learner","login")
    go(other,"profile")
    expect(other.locator("#classes")).to_contain_text("Submitted")
    expect(other.locator("html")).to_have_attribute("data-theme","dark")
    assert not errors, errors

with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    env=dict(os.environ, DATABASE=tmp+"/test.sqlite")
    command="""import {app} from './server/app.mjs'
const s=app(process.env.DATABASE)
s.listen(0,'127.0.0.1',()=>console.log('http://127.0.0.1:'+s.address().port))"""
    proc=subprocess.Popen(["node","--input-type=module","-e",command],stdout=subprocess.PIPE,text=True,env=env)
    try:
        url=proc.stdout.readline().strip()
        engine=os.environ.get("ENGINE","chromium")
        browser=getattr(pw,engine).launch(executable_path=os.getenv("CHROMIUM") if engine=="chromium" else None)
        journey(browser,url,env)
        browser.close()
        print(engine,"guest, pilot, account and private class journeys passed")
    finally:
        proc.terminate()
        proc.wait()
