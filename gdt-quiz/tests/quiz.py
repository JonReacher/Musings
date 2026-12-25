"""Exercise the quiz with an independent answer key. Requires Python Playwright."""
from math import hypot, sqrt
import os
from playwright.sync_api import sync_playwright

# Match answer text rather than shuffled letters. Recompute all 18 numeric answers.
foundation = [
    "A basic dimension defining", "A cylinder 0.20 in diameter", "align the lower edge B",
    "Use it for information", "11.98 and bore Ø12.00", "full-length envelope",
    "two free parallel planes", "Individual surface line elements", (20.12 - 20) / 2,
    "free to translate", "along their normal", 25.049 - 24.987,
    "Translation along Z and rotations about X and Y", "Rotation about the bore",
    "Clock the flange", "three specified target points", "Expand a perfect cylinder", (20.08 - 20) / 2,
    2 * hypot(.03, .04), "approximately 0.226", "limit stays at Ø0.15", 2 * max(.10, .02),
    sqrt(.1**2 - .06**2), "Each axis requires Ø0.18",
    .20 + 10.16 - 10, 8 + .12, .18 + 6.4 - 6.25, "one allowed datum-frame placement",
    .13 - (.14 + 8.06 - 8)/2, 10.1 + .08,
    "−0.20 to +0.20", .60 - .10, "each specified cross-section", .026 - (-.018),
    "combined surface sweep", "Hold a fixed radius",
    "Hole-to-hole relationship", "independent position requirement", "Over the 18 above",
    9 - .25, "local diameter exceeds", "opposite directions",
    8.5 - 8, (8.5 - 8)/2, 2 * (.020 + 18 * .005), 12 + 2 * .075,
    "Verify the setup", "+0.03 to +0.04, inclusive"
]
# The second section adds two controls. Application questions are deliberately
# spaced after the corresponding foundation questions within each section.
foundation[12:12] = ["Fit two concentric circles", "Two parallel planes 0.08 apart, both"]
applications = [
    16+50, .10/2, "Left edge face C", 49+2, 12-11.96, 10.10-10.09,
    .02+.01, .05, .07-.08/2, .12-.08, .05-.02, 24+.05, 8.02-8, .02+.04,
    "X translation only", .03*2, "Along Y in the plane", "Relieve the fixture", 20.02, 20.04-20,
    .24-2*hypot(.06,.08), 2*hypot(.08,.06)-.16, .14-.12, .20-.16, sqrt(.05**2-.03**2), 2*.10,
    12.04-12, 8+.06-7.84, (.12+.04)/2, .12-.10, .11-.09, 10.10+.03-10.04,
    .13-.20/2, .42-.06-.20, .14-.24/2, .02+.01, .02+.04, .11-.08,
    .10-.06, .06/2, 100+14, 9-.09, 9.31-9.30, .07+.09,
    2*.32-.12, .32-.12, 2*(.03+12*.005), 12.06-12, (10-.12)/2, max(.13-.11,.10-.09)
]
key = []
offset = 0
for length in [6,8,6,6,6,6,6,6]:
    key += foundation[offset:offset+length] + applications[offset:offset+length]
    offset += length
assert len(key)==100

url = os.getenv("QUIZ_URL","http://127.0.0.1:4173/gdt-quiz/")
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'))
    page=browser.new_page(viewport={'width':1280,'height':768})
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.on("console",lambda e: errors.append(e.text) if e.type=='error' else None)
    page.set_default_timeout(15000)
    page.goto(url)
    page.wait_for_selector('.choice')

    def click(action):
        page.locator('[data-action="'+action+'"]').first.click()

    def count(what):
        return page.locator(what).count()

    def choice_orders():
        return page.evaluate("""() => Object.fromEntries(attempt().ids.flatMap((id,i)=>
          questions[id].choices ? [[id, attempt().order[i]]] : []))""")

    def check_reshuffle(before, after):
        assert after
        for question, order in after.items():
            assert sorted(order)==list(range(5))
            assert all(old!=new for old,new in zip(before[question],order)), question

    initial=choice_orders()
    assert len(initial)==36
    choices=page.locator('.choice').all_text_contents()
    click('restart')
    click('reset')
    main_orders=choice_orders()
    check_reshuffle(initial,main_orders)
    moved=page.locator('.choice').all_text_contents()
    assert all(a!=b for a,b in zip(choices,moved))
    page.reload()
    assert main_orders==choice_orders()
    assert moved==page.locator('.choice').all_text_contents()

    def verify_layout():
        return page.evaluate('''() => {
          const errors=[];
          for(let i=0;i<questions.length;i++){
            go(i);
            if(document.documentElement.scrollWidth>innerWidth) errors.push('overflow '+i);
            const art=document.querySelector('figure .art');
            const b=art.getBBox();
            if (b.x<0 || b.y<0 || b.width+b.x>600 || b.height+b.y>450) errors.push('drawing '+i);
            if (art.innerHTML.match(/undefined|NaN|@M|@L/)) errors.push('invalid '+i);
          }
          go(0);
          return errors;
        }''')

    # Check pairing and the scored properties of every topic and training case.
    page.evaluate("""() => {
      for (const [i,q] of foundations.entries()){
        if(q.choices && misconceptions[i+1]?.length!==4) throw Error('missing feedback '+i);
      }
      for (const topic of topics) {
        const pair=questions.filter(q=>q.topic===topic.id);
        const seen=new Set();
        if(pair.length!==2 || !topic.rule || !topic.check) throw Error(topic.name);
        for(const q of [...pair,...Array.from({length:34},(_,i)=>topic.make(i+1))]){
          const text=JSON.stringify(q);
          if(!q.why || !q.figure.body || /undefined|NaN/.test(text)) throw Error(topic.name);
          if(q.choices ? new Set(q.choices).size!==5 : !Number.isFinite(q.value)) throw Error(topic.name);
          if(seen.size<5 && seen.has(q.prompt+q.context+q.figure.body)) throw Error('duplicate '+topic.name);
          seen.add(q.prompt+q.context+q.figure.body);
        }
      }
    }""")
    for width in (320,390,768,820,1280):
        print('checking layout',width,flush=True)
        page.set_viewport_size({'width':width,'height':768})
        issues=verify_layout()
        assert not issues,issues
        click('expand')
        original=page.locator('.viewport .art').bounding_box()['width']
        click('plus')
        assert page.locator('.viewport .art').bounding_box()['width']>original
        click('minus')
        page.keyboard.press('Escape')
    click('reference')
    assert count('details')==6
    click('close')
    page.keyboard.press('f')
    page.keyboard.press('ArrowRight')
    assert 'shape' in page.inner_text('#prompt')
    page.keyboard.press('ArrowLeft')
    assert count('.flagged')==1
    click('map')
    assert count('.index button')==100 and count('.index button i')==1
    assert count('.topicRow')==50
    page.locator('[data-jump="6"]').click()
    for raw in ['','..1','1mm','e','1,0,0','1e2']:
        page.fill('#value',raw)
        page.press('#value','Enter')
        assert count('.feedback')==0 and page.inner_text('#error')
    click('map')
    click('resume')
    click('restart')
    click('close')
    assert count('.flagged')==1
    print('100 questions, mixed results',flush=True)

    def answer(i,wrong):
        target=key[i]
        if isinstance(target,str):
            assert count('.choice')==5
            items=page.locator('.choice').all_text_contents()
            assert len(set(a.strip()[1:] for a in items))==5
            index,=[j for j,t in enumerate(items) if target in t]
            selected=(index+int(wrong))%5
            if i%2: page.keyboard.press('abcde'[selected])
            else: page.locator('.choice').nth(selected).click()
            assert count('.choice:disabled')==5
            assert target in page.inner_text('.choice.good')
            page.keyboard.press('a')
        else:
            value=str(round(target + (.01 if wrong else 0),3))
            page.fill('#value',value.replace('.',',') if i%2 else value)
            if i%2: page.press('#value','Enter')
            else: page.locator('form button').click()
            assert count('#value:disabled')==1
        assert count('.feedback.bad' if wrong else '.feedback.good')==1,(i,page.inner_text('body'))
        assert page.locator('.feedback').bounding_box()['y']<768
    misses={1,14,34,55,90,99}

    def practice(i, expected):
        # Correct, wrong, wrong, correct, correct. Only the final pair should release the learner.
        original_score=page.locator('.tally b').all_text_contents()
        assert count('.lesson h4')==3
        click('map')
        assert count('.index button:enabled')==0
        click('close')
        for step,streak in enumerate([1,0,0,1,2]):
            click('next')
            assert count('.practice')==1 and count('[data-action=next]')==0
            page.keyboard.press('ArrowRight')
            page.keyboard.press('ArrowLeft')
            assert page.evaluate('attempt().index')==i
            assert page.evaluate('training().count')==step+1
            if step==0:
                click('lesson')
                assert count('dialog .lesson')==1
                click('close')
            if step in (1,3):
                content=page.inner_text('.question')
                page.reload()
                assert page.inner_text('.question')==content
            correct=expected[step]
            wrong=not streak
            if isinstance(correct,str):
                items=page.locator('.choice').all_text_contents()
                index,=[j for j,t in enumerate(items) if correct in t]
                page.locator('.choice').nth((index+int(wrong))%5).click()
                assert correct in page.inner_text('.choice.good')
            else:
                page.fill('#value',str(round(correct+int(wrong),3)))
                page.press('#value','Enter')
                assert abs(page.evaluate('question().value')-correct)<1e-8
            assert page.evaluate('attempt().drill.streak')==streak
            assert count('.feedback.bad .lesson h4')==(3 if wrong else 0)
            if step==1:
                page.reload()
                assert count('.feedback.bad .lesson h4')==3
            assert original_score==page.locator('.tally b').all_text_contents()

    variants=[7,14,4,11,1]
    practice_keys={
        1:[(5+v)/100*(2 if j%2==0 else 1) for j,v in enumerate(variants)],
        14:[20+2*(4+v+3+v%5)/100 if j%2==0 else (3+v%5)/100 for j,v in enumerate(variants)],
        34:['X and Y translations','Y translation and rotation','No remaining degrees',
            'Z translation and rotations','X translation only'],
        55:[(.08-(v%3)/100) if j%2==0 else (.04+v/100)-.02-(v%3)/100 for j,v in enumerate(variants)],
        90:[max(.06,abs(.06-(12+v)*.005)) if j%2==0 else 2*(.03+(12+v)*.005)
            for j,v in enumerate(variants)],
        99:[(3+v%5)/100 if j%2==0 else (2+v)/100 for j,v in enumerate(variants)]
    }

    for i in range(100):
        assert f'{i+1:02}' in page.inner_text('.section h2')
        answer(i,i in misses)
        if i in (0,1,14,23,99):
            contents=page.inner_text('.question')
            page.reload()
            assert contents==page.inner_text('.question')
        assert sum(int(n) for n in page.locator('.tally b').all_text_contents())==i+1
        if i in misses:
            practice(i,practice_keys[i])
        click('next')
    assert '18 of 30' in page.inner_text('.summary')
    assert '94 of 100' in page.inner_text('.results')
    assert count('.results .row')==8
    page.locator('.results .row button').first.click()
    click('next')
    assert count('.feedback.bad')==1
    click('results')
    click('retry')
    retry_orders=choice_orders()
    check_reshuffle(main_orders,retry_orders)
    page.reload()
    assert retry_orders==choice_orders()
    for i in sorted(misses):
        answer(i,False)
        click('next')
    assert '6 of 6' in page.inner_text('.results')
    click('back')
    assert '94 of 100' in page.inner_text('.results')
    assert main_orders==choice_orders()
    click('retry')
    second_retry=choice_orders()
    check_reshuffle(main_orders,second_retry)
    check_reshuffle(retry_orders,second_retry)
    click('restart')
    click('reset')
    restarted=choice_orders()
    check_reshuffle(main_orders,restarted)
    check_reshuffle(second_retry,{i:restarted[i] for i in second_retry})
    assert count('.flagged')==0 and count('.feedback')==0
    assert page.locator('.tally b').all_text_contents()==['0','0']
    print('storage disabled, phone, skip wrapping',flush=True)
    page.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('disabled')}})")
    page.set_viewport_size({'width':375,'height':767})
    page.reload()
    assert page.is_visible('#storage')
    page.evaluate('go(99)')
    click('next')
    answer(0,True)
    assert count('.diagnosis')==1
    assert 'Why ' in page.inner_text('.diagnosis')
    assert not errors,errors
    browser.close()
    print('All checks passed.')
