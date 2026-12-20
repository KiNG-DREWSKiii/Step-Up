"""Focused WCAG scan of the static Pages layout. No network-loaded scripts."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os
import threading
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

with ThreadingHTTPServer(("127.0.0.1", 0), Quiet) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    page = browser.new_page(reduced_motion="reduce")
    page.goto(f"http://127.0.0.1:{server.server_port}/")
    page.add_script_tag(path=Path(os.environ["AXE"]))
    violations = []

    def check(name):
        issues = page.evaluate("""async()=> (await axe.run(document,{
          runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}
        })).violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])""")
        if issues:
            violations.append((theme, name, issues))
        for width in [320, 375, 600, 768, 820, 1024, 1440]:
            page.set_viewport_size({"width":width,"height":820})
            if page.evaluate("document.documentElement.scrollWidth > innerWidth"):
                violations.append((theme, name, width))
        page.set_viewport_size({"width":375,"height":820})

    page.set_viewport_size({"width":375,"height":820})
    for theme in ["light","dark"]:
        for view in ["home","learn","practice","progress","profile"]:
            page.locator(f'nav [data-act="nav:{view}"]').press("Enter")
            assert page.locator("#app h1").evaluate("h=>h===document.activeElement")
            check(view)
        page.locator('[data-act="nav:pilot"]').click()
        check("pilot")
        page.click('nav [data-act="nav:home"]')
        page.click('[data-act="nav:pathway"]')
        page.select_option("#field","Calculus II")
        check("ladder")
        page.locator('.rungs [data-j=map][data-key=fractions]').press("Enter")
        check("skill map")
        page.click('[data-j=back]')
        page.click('[data-key=course]')
        check("placement")
        while page.locator('[data-j=pass]').count():
            page.click('[data-j=pass]')
        check("placement result")
        page.locator('nav [data-act="nav:practice"]').click()
        page.locator('[data-act="nav:rush"]').click()
        check("rush")
        page.locator('nav [data-act="nav:home"]').click()
        page.locator("#search").fill("IBP")
        page.locator('[data-act="start:1"]').click()
        check("fixed lesson")
        page.locator('nav [data-act="nav:practice"]').click()
        page.select_option("[data-filter=course]", "Calculus II")
        page.select_option("[data-filter=mode]", "Exam Mode")
        page.locator("[data-p=begin]").click()
        page.locator("[data-p=hint]").click()
        check("exam hint")
        page.click('nav [data-act="nav:home"]')
        page.click("#accumulate summary")
        check("accumulation")
        page.evaluate("StepUp.renderPractice(null,{a:'lesson',v:'harmonics:1:Independent Practice'})")
        page.click(".motion summary")
        page.click(".report summary")
        check("harmonics and issue reporting")
        page.click('nav [data-act="nav:profile"]')
        page.click("details:has(input[type=file]) summary")
        check("guest restore")
        page.goto(f"http://127.0.0.1:{server.server_port}/#/unit/Calculus%20II/Integration%20by%20parts")
        page.wait_for_selector(".tracks")
        check("Learn Practice Challenge")
        page.click('[data-act="concept:parts"]')
        check("worked lesson")
        page.goto(f"http://127.0.0.1:{server.server_port}/#/lesson/fractions")
        page.wait_for_selector(".reader svg")
        check("interactive lesson")
        page.click('[data-act="study:fractions"]')
        page.locator(".chapters").get_by_text("Explore",exact=True).click()
        check("teaching model")
        page.locator(".chapters").get_by_text("Check",exact=True).click()
        check("lesson check")
        page.goto(f"http://127.0.0.1:{server.server_port}/#/goals")
        page.wait_for_selector("#pathChoice")
        check("goal paths")
        page.click('[data-act="nav:skills"]')
        check("repertoire")
        for route,selector in [("reference","#lookup"),("projects","[data-act='project:timer']"),("project/calibrate","#answer"),("transfer","form select")]:
            page.evaluate("r=>location.hash='/'+r",route)
            page.wait_for_selector(selector)
            if route=="reference":
                page.fill("#lookup","OLS")
                page.locator("#articles summary").first.click()
            check(route)
        page.evaluate("location.hash='/study/branch'")
        page.wait_for_selector(".chapters")
        page.locator(".chapters").get_by_text("Explore",exact=True).click()
        page.click("#experiment summary")
        check("guided prediction")
        page.locator(".chapters").get_by_text("Check",exact=True).click()
        page.click("#otherForm")
        check("reasoning check")
        for lesson,label in [("chain","Rule"),("logic","Check")]:
            page.evaluate("k=>location.hash='/study/'+k",lesson)
            page.wait_for_function("k=>document.querySelector('h1').textContent.includes(StepUp.lessons.get(k).title)",arg=lesson)
            page.locator(".chapters").get_by_text(label,exact=True).click()
            if lesson=="chain":
                page.press(".inspector > summary","Enter")
                page.locator(".inspector details summary").first.press("Space")
            else:
                page.locator(".claims button").first.press("Enter")
            check(lesson)
        page.evaluate("location.hash='/study/optimum'")
        page.wait_for_function("document.querySelector('h1').textContent===StepUp.lessons.get('optimum').title")
        page.locator(".chapters").get_by_text("Rule",exact=True).click()
        page.get_by_text("Another perspective", exact=True).press("Enter")
        check("representation")
        page.locator(".chapters").get_by_text("Apply",exact=True).click()
        page.click('[data-act$=":plan"]')
        page.press("#build","Enter")
        check("build a plan")
        page.evaluate("location.hash='/transfer'")
        page.locator(".thinking summary").first.press("Enter")
        check("transfer explanation")
        page.locator("#theme").click()
    browser.close()
    server.shutdown()
    assert not violations, violations
    print("Thirty-four views, two themes, seven widths passed")
