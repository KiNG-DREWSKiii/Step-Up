"""Smoke-test the anonymous student journey on the actual published site."""
import os
import sys
from urllib.parse import urljoin, urlsplit
from playwright.sync_api import expect, sync_playwright

url = sys.argv[1].rstrip("/") + "/"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    # Playwright contexts are isolated, nonpersistent incognito sessions.
    context = browser.new_context(viewport={"width": 390, "height": 844})
    assert not context.cookies()
    page = context.new_page()
    errors, unexpected = [], []
    page.on("pageerror", lambda error: errors.append(str(error)))

    def check_request(request):
        if request.method != "GET" or not request.url.startswith(url):
            unexpected.append((request.method, urlsplit(request.url).path))

    page.on("request", check_request)
    response = page.goto(url)
    assert response and response.ok and page.url == url, page.url
    expect(page.locator("#account, .demoBanner, input[type=password]")).to_have_count(0)
    page.locator('nav [data-act="nav:profile"]').click()
    expect(page.locator("#accounts")).to_contain_text("Guest mode")
    page.locator("nav [data-act='nav:home']").click()
    page.locator('[data-act="lesson:substitution:0"]').click()
    page.locator("[data-p=hint]").click()
    expect(page.locator("#studio")).to_contain_text("Hint 1")
    page.reload()
    page.locator("[data-act=resume]").click()
    expect(page.locator("#studio")).to_contain_text("Hint 1")
    page.locator("nav [data-act='nav:practice']").click()
    page.locator('[data-p=page][data-value=Rated]').click()
    expect(page.locator("#studio")).to_contain_text("Ready for placement")
    page.locator('[data-act="nav:rush"]').click()
    page.locator("#rush button").click()
    expect(page.locator(".choice")).to_have_count(2)
    assert not errors and not unexpected, (errors, unexpected)
    for path in ["server/app.mjs", "server/demo.mjs", "tests/product.py"]:
        assert context.request.get(urljoin(url, path)).status == 404, path
    context.close()
    browser.close()
    print("Anonymous practice, local resume, ratings, Rush and asset exclusions passed", url)
