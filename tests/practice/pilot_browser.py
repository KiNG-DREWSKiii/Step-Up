"""Run in the same isolated origin as the existing exercises."""

def pilot(page, click, fits):
    def action(p, value=None):
        selector = f'[data-p="{p}"]'
        if value is not None:
            selector += f'[data-value="{value}"]'
        page.locator(selector).first.click()

    def answer(value):
        page.locator('[name=answer]').fill(value)
        page.locator('[name=answer]').press('Enter')

    def select(name, value):
        page.locator(f'[data-hub="{name}"]').select_option(value)

    page.set_viewport_size({"width": 768, "height": 1024})
    click("nav:practice")
    action("page","Paths")
    fits()
    action("independent","logparts")
    page.locator('.choice').filter(has_text='Set u=').click()
    action("next")
    page.locator("#studio summary").first.click()
    action("switch")
    answer("1/0")
    assert "Unable to verify" in page.locator('[role=status]').inner_text()
    action("hint")
    answer("42")
    assert "Try again" in page.locator('[role=status]').inner_text()
    answer("0")
    action("next")
    assert 'dv=x' in page.locator('#prompt').inner_text()
    for _ in range(3):
        answer(page.evaluate("""() => {
          const n=Number(document.querySelector('#studio small').textContent.split('seed ')[1])
          const i=Number(document.querySelector('#studio > p').innerText.split('move ')[1].split(' ')[0])-2
          return StepUp.practice.generate('logparts',n).paths[1][i].answer
        }"""))
        action("next")
    assert 'Compare routes' in page.locator('.analysis').inner_text()
    action('frame','1')
    action('frame','0')
    action('drill')
    page.locator('.choice').filter(has_text='Set u=').click()
    action('next')
    action('return')
    action('back')
    action('page','Tactics')
    select('motif','5')
    fits()
    assert 'Diagonalization' in page.locator('#studio').inner_text()
    action('page','Rated')
    select('ratingCourse','Calculus II')
    for i in range(3):
        action('rank')
        if i==0:
            answer('unknown(1)')
            assert 'Unable to verify' in page.locator('#studio').inner_text()
            page.reload()
            click("nav:practice")
            action('page','Rated')
            assert "Resume" in page.locator('#studio').inner_text()
            action('rank')
        answer(page.evaluate("""() => {
          const [id,n]=StepUp.ratings.local.active.split('/')
          return StepUp.practice.generate(id,+n).paths[0].at(-1).options[0]
        }"""))
        assert 'Correct' in page.locator('#studio').inner_text()
        action('standings')
    assert '3 rated' in page.locator('#studio').inner_text()
    assert page.locator('#studio svg').count()>=1
    fits()
    page.set_viewport_size({"width": 360, "height": 780})
    action('page','Classroom')
    select('course','Calculus I')
    select('unit','Derivatives')
    page.locator('input[value=chain]').check()
    page.locator('[name=code]').fill('trial-001')
    page.locator('[name=due]').fill('2027-05-01')
    page.locator('#assignment button').click()
    fits()
    action('assigned')
    page.locator('.choice').filter(has_text='Multiply').click()
    action('next')
    answer(page.evaluate("""() => {
        const {id,seed}=StepUp.classroom.tasks[0].items[0]
        return StepUp.practice.generate(id,seed).paths[0][0].answer
    }"""))
    action('next')
    action('back')
    assert '1/1 complete' in page.locator('#studio').inner_text()
    page.reload()
    click('nav:practice')
    action('page','Classroom')
    assert '2/2 first tries' in page.locator('#studio').inner_text()
    for width in (360,768,1280):
        page.set_viewport_size({"width":width,"height":850})
        for name in ('Practice','Paths','Tactics','Rated','Classroom'):
            action('page',name)
            fits()
    assert page.evaluate("StepUp.ratings.local.profile('Calculus II').n") == 3


def touch(browser, url):
    """Isolated profile with prior library and Phase 4 progress."""
    page = browser.new_page(viewport={"width": 390, "height": 844},
                            is_mobile=True, has_touch=True)
    page.set_default_timeout(4000)
    page.goto(url)
    page.evaluate("""() => {
      localStorage.setItem('stepup-rebuild-v3',JSON.stringify({done:{'1:0':true},days:{},review:{}}))
      localStorage.setItem('stepup-practice-v1',JSON.stringify({dot:{first:3,n:3,hints:0,last:Date.now()}}))
    }""")
    page.reload()
    page.locator('[data-act="nav:progress"]').tap()
    assert page.locator('.stats b').first.inner_text() == '10'
    page.locator('[data-act="nav:practice"]').tap()
    assert page.evaluate("StepUp.mastery.stats('dot').n")==3
    page.locator('[data-p=page][data-value=Paths]').tap()
    page.locator('[data-hub=path]').select_option("5")
    page.locator('[data-p=visual][data-value=phase]').tap()
    assert page.locator("#probe").is_visible()
    page.locator('[data-p=probe]').tap()
    assert page.locator('.feedback').is_visible()
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert page.evaluate("StepUp.ratings.local.profile('Signals and Systems').n")==0
    page.close()
