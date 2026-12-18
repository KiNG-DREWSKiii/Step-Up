"""Run against the static app using an isolated loopback origin."""
import os
import threading
from pathlib import Path
from practice.pilot_browser import pilot, touch
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


with ThreadingHTTPServer(("127.0.0.1", 0), QuietHandler) as server, sync_playwright() as p:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    browser = p.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    page = browser.new_page(viewport={"width": 375, "height": 812})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.set_default_timeout(4000)
    page.goto(f"http://127.0.0.1:{server.server_port}/")

    def click(action):
        page.locator(f'[data-act="{action}"]').first.click()

    def fits():
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")

    fits()
    page.locator("#search").fill("IBP")
    click("start:1")
    click("think")
    assert page.locator(".choice").count() == 0
    click("reveal")
    click("hint")
    assert "Hint 1" in page.locator(".feedback").inner_text()
    page.evaluate("""() => [...document.querySelectorAll('.choice')]
        .find(x=>x.textContent===StepUp.banks[0][0].steps[0].wrong[0]).click()""")
    page.reload()
    click("nav:review")
    click("review:1:0")
    page.get_by_text("u=x, dv=e^(2x) dx", exact=True).click()
    click("next")
    assert not page.locator('[data-act="review:1:0"]').count()
    click("nav:learn")
    click("start:151")
    fits()
    page.set_viewport_size({"width": 1200, "height": 850})
    # Walk actual shuffled choices using the keys checked in the math suite.
    result = page.evaluate("""() => {
        const click = a => document.querySelector('[data-act="'+a+'"]').click()
        const models=new Set()
        let moves=0
        for(const b of StepUp.banks.flat()){
            if(b.id<=151){
                click('nav:learn')
                const input=document.querySelector('#search')
                input.value=b.course
                input.dispatchEvent(new Event('input',{bubbles:true}))
                click('start:'+b.id)
            }
            if(b.model){
                models.add(b.model)
                const plot=document.querySelector('#model .plot')
                if(!plot?.childElementCount) throw Error('No plot '+b.id)
                const slider=document.querySelector('#model-slider')
                if(slider){
                    const before=plot.innerHTML
                    slider.value='0.91'
                    slider.dispatchEvent(new Event('input',{bubbles:true}))
                    if(before===plot.innerHTML || !slider.isConnected) throw Error('Slider '+b.id)
                }
            }
            for(const s of b.steps){
                const choice=[...document.querySelectorAll('.choice')].find(c=>c.textContent===s.a)
                if(!choice)throw Error('Missing choice '+b.id+' '+s.a)
                choice.click()
                click('next')
                moves++
            }
            if(!document.querySelector('.trail') || document.querySelectorAll('.trail article').length!==b.steps.length) throw Error('Trail '+b.id)
            if(b.id>=151 && b.id<156)click('start:'+(b.id+1))
        }
        return {moves,models:[...models]}
    }""")
    page.reload()
    click("nav:progress")
    assert str(result["moves"] * 10) in page.locator(".stats").inner_text()
    click("nav:practice")
    assert page.evaluate(Path("tests/practice/browser.js").read_text()) >= 100
    page.reload()
    click("nav:practice")
    assert page.evaluate("StepUp.mastery.stats('dot').n") == 7
    page.set_viewport_size({"width": 375, "height": 812})
    fits()
    page.locator('[data-filter=mode]').select_option('Visual Challenges')
    page.locator('[data-filter=topic]').select_option('overlap')
    page.locator('[data-p=begin]').click()
    fits()
    page.locator("#probe").press("ArrowRight")
    assert page.locator("#probe").input_value() == "1"
    click("nav:learn")
    page.locator("#search").fill("Complex Analysis")
    click("course:Complex Analysis")
    click("unit:Residues")
    click("practice:residue")
    assert page.locator('[data-filter=topic]').input_value() == "residue"
    page.locator('[data-p=begin]').click()
    page.locator('[data-p=hint]').click()
    page.locator('[data-p=tool]').click()
    assert "Double-pole residues" in page.locator("#studio").inner_text()
    fits()
    pilot(page, click, fits)
    touch(browser, page.url)
    assert not errors, errors
    print(result)
    browser.close()
    server.shutdown()
