"""Run isolated browser sandboxes with no disk database or real credentials."""
import os
import subprocess
from playwright.sync_api import sync_playwright, expect

command = """
import {app} from './server/app.mjs'
import {sandbox} from './server/demo.mjs'
const server=app(':memory:',undefined,sandbox)
server.listen(0,'127.0.0.1',()=>console.log('http://127.0.0.1:'+server.address().port))
"""
proc = subprocess.Popen(["node", "--input-type=module", "-e", command],
                        stdout=subprocess.PIPE, text=True)
try:
    url = proc.stdout.readline().strip()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
        def open_role(page, role):
            page.click(".demoBanner")
            with page.expect_navigation():
                page.click(f'#accounts button[value={role}]')
            page.click(".demoBanner")
            expect(page.locator("#classes")).to_contain_text("Signals lab")
        student = browser.new_page(viewport={"width": 375, "height": 820})
        student.set_default_timeout(5000)
        student.goto(url)
        assert student.request.post(url+"/signup", headers={"Origin":url}, data={}).status == 403
        open_role(student,"student")
        expect(student.locator("#classes")).to_contain_text("Submitted")
        student.fill("#classes [name=answer]","0")
        student.click("#classes [value=submit]")
        expect(student.locator("#classes")).to_contain_text("Revisit")
        open_role(student,"instructor")
        expect(student.locator("#classes summary").last).to_contain_text("1 submitted")
        assert student.evaluate("document.documentElement.scrollWidth<=innerWidth")
        peer = browser.new_page()
        peer.goto(url)
        open_role(peer,"instructor")
        expect(peer.locator("#classes summary").last).to_contain_text("0 submitted")
        browser.close()
        print("Demonstration roles and isolation passed")
finally:
    proc.terminate()
    proc.wait()
