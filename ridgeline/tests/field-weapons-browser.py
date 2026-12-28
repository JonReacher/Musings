"""Check field equipment and renderer recovery after npm run build:inspector."""
import os
from pathlib import Path

from playwright.sync_api import sync_playwright


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'),
                                 headless=True, args=['--enable-unsafe-swiftshader', '--disable-dev-shm-usage'])
    tab = browser.new_page(viewport={'width': 720, 'height': 450})
    errors = []
    tab.on('pageerror', lambda e: errors.append(str(e)))
    tab.on('console', lambda m: errors.append(m.text[:300]) if m.type == 'error' else None)
    url = 'https://ridgeline.test/inspector.html?capture&backend=gpu'
    body = Path(__file__).with_name('inspector.html').read_text()
    tab.route(url, lambda r: r.fulfill(body=body, content_type='text/html;charset=utf-8'))
    tab.goto(url)
    tab.wait_for_function('window.inspection?.ready')
    tab.evaluate("""()=>{
      const {v,s,render,actor}=inspection,a=actor()
      const check=(flag,id)=>{if(!flag)throw Error(id)}
      const opts={cut:true,unit:0,time:0,turn:48,tilt:5,distance:1.9,pose:'aim'}
      const primary={weapon:'mk22',parts:{optic:'pmii',rail:'peq',finish:'woodland',muzzle:'ultra338'}}
      const pistol={weapon:'g19',parts:{optic:'acro',rail:'x400',finish:'desert',muzzle:'omega',feed:'extended'}}
      const show=(build,extra)=>{
        render(0,{...opts,...build,...extra})
        check(a.root.visible&&a.levels[a.level].visible,'actor culled')
        check(a.rig.weapon.id===build.weapon,'wrong build')
        check(a.root.children.filter(o=>o.visible&&o.userData.source).length===1,'two body draws')
        check(a.palette.every(Number.isFinite),'palette')
        return a.levels[a.level]
      }
      check(!v.renderer.software,'GPU setup')
      const oldGun=show(primary),sidearm=show(pistol,{pose:'fire'})
      check(a.muzzle.visible&&Math.abs(a.muzzle.scale.x-.24)<1e-5,'suppressor flash')
      const gun=show(primary)
      check(oldGun!==gun&&!oldGun.parent,'invalidated stowed mesh')
      check(show(primary)===gun&&show(pistol,{pose:'reload',time:.55})===sidearm,'WebGL cache')
      const before=a.palette.slice(),time=a.lastTime
      v.useSoftware('field integration')
      check(v.renderer.software&&v.renderer.fast,'WASM recovery')
      check(!gun.parent&&!sidearm.parent,'stale meshes')
      check(a.palette.every((x,i)=>x===before[i])&&time===a.lastTime,'pose changed')
      const newSidearm=a.levels[0]
      check(newSidearm.parent===a.root&&newSidearm.visible&&
        newSidearm.geometry.attributes.position.array.some(x=>x),'missing body')
      check(show(pistol)===newSidearm,'sidearm cache')
      const newGun=show(primary)
      check(newGun.geometry.index.count<22000*3,'software budget')
      const grain=newGun.geometry.attributes.grain
      check(grain.array.some((c,i)=>i%3===2&&c===6),'missing weapon coating')
      const n=v.renderer.arena,roots=a.root.children.length
      for(let i=0;i<4;i++){
        check(show(pistol)===newSidearm,'WASM pistol reuse')
        check(show(primary)===newGun,'WASM primary reuse')
      }
      check(n===v.renderer.arena&&roots===a.root.children.length,'persistent mesh growth')
      const levels=[1.9,6,24].map(distance=>{show(primary,{distance});return a.level})
      check(levels.join()==='0,1,2','levels '+levels)
      s.players[0].zoom=6
      show(primary,{distance:6})
      check(a.level===0,'scope zoom')
      s.players[0].zoom=1
      show(primary,{pose:'knife',time:.25})
      check(a.blade.visible&&a.empty.visible&&!a.knife.visible&&a.sling.visible,'allied blade')
      show(pistol,{pose:'optic',time:1})
      check(!a.blade.visible&&!a.empty.visible&&a.knife.visible&&!a.sling.visible,'holstered pistol')
      render(0,{...opts,unit:9,weapon:'ak47',pose:'knife',time:.25})
      check(actor().rig.weapon.id==='ak47'&&!actor().rig.stowed,'guard loadout')
      check(actor().sling.visible&&actor().blade.visible&&actor().blade.geometry!==a.blade.geometry,'guard blade')
      render(0,{...opts,unit:9,weapon:'m17'})
      check(actor().rig.weapon.id==='ak47','guard received player pistol')
      render(0,{...opts,unit:10,pose:'ready',weapon:'m17'})
      check(actor().scout&&!actor().rig.weapon,'armed scout')
    }""")
    assert not errors, errors
    browser.close()
    print('Field weapons, swaps, renderer recovery, scoped detail and guard restrictions passed.')
