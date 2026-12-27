'use strict';

// Run with node --test tests/visuals.cjs. Only these checks need Playwright.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { createHash } = require('node:crypto');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file));
const html = read('index.html').toString();
const inventory = dir => fs.readdirSync(path.join(root, dir), { recursive: true })
  .map(name => dir + '/' + name.split(path.sep).join('/'));
const art = inventory('art').filter(file => /\.(webp|svg)$/.test(file));
const fonts = inventory('fonts').filter(file => file.endsWith('.woff2'));

test('the original cast has the same names and portrait data', () => {
  const faces = [...html.matchAll(/\b(\w+):'data:image\/jpeg;base64,([^']+)'/g)]
    .map(([, key, data]) => key + ':' + data).sort();
  assert.equal(faces.length, 32);
  assert.equal(createHash('sha256').update(faces.join('\n')).digest('hex'),
    'ebb85e8a8508495756f4f69d560937beccc4a2f3f1851785ac5b54711d6ebada');
});

// Allow only the files shipped with the game. Expose a few shortcuts inside
// the test page's closure so we can visit late-game scenes without a multi-year
// playthrough. No test globals or alternate code paths ship with the game.
const harness = String.raw`
  window.finca = {
    pause() {
      userSpeed(0);
      talk.queue.length=0; renderTalk();
      opsOpen=false; renderOps(true);
      $('toasts').replaceChildren();
    },
    portraits: Object.values(ART),
    listings: LISTINGS.map(l => l.id),
    styles: Object.keys(STYLES),
    markets: MARKETS.map(m => m.k),
    openListing, openShop, openWorld, openScene, closeScene, openElder, closeElder, openBench, closeBench,
    selectedMarket: () => city.wsel,
    lesson(kind) { stopGame(); startGame(kind); renderElder(); },
    weather(name) { wx=name; },
    refreshOps() { renderOps(false); },
    keeper(present) { staff.keeper=present; renderScene(); },
    localShops: () => cityB.filter(b => b.lid).map(b => b.lid).concat(TOWN_LID),
    focusShop(id) {
      const shop=id===TOWN_LID ? buildings.find(b => b.type==='tienda') : cityB.find(b => b.lid===id);
      focusPlace(shop.c+shop.w/2, shop.r+shop.h/2, W<500 ? .8 : 1.65);
    },
    get shopId() { return scene?.lid; },
    get plan() { return shopOfLid(1).plan; },
    get zoom() { return cam.z; },
    get farm() { return [gameMeta.farm, map.length, city.shops.length, biz.products.length]; },
    destination(name) {
      for (let y=0; y<H; y+=8) for (let x=0; x<W; x+=8) {
        const point=landscape.waypoint(x,y);
        if (point?.name===name) return [point.x+point.w/2,point.y+point.h/2];
      }
      throw new Error('Unreachable waypoint: '+name);
    }
  };
`;

async function serve(t) {
  const files = new Set([...art, ...fonts, 'index.html', 'landscape.js', 'studio.js', 'scenes.js', 'interface.css']);
  const types = { '.js':'text/javascript', '.html':'text/html', '.css':'text/css',
    '.webp':'image/webp', '.svg':'image/svg+xml', '.woff2':'font/woff2' };
  const server = http.createServer((req, res) => {
    const file = req.url.slice(1);
    if (!files.has(file)) return res.writeHead(404).end();
    const bytes = file==='index.html' ? html.replace(/(?=\}\)\(\);\s*<\/script>\s*<\/body>)/, harness) : read(file);
    res.writeHead(200, { 'Content-Type':types[path.extname(file)] });
    res.end(bytes);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  return 'http://127.0.0.1:' + server.address().port + '/';
}

test('La Bella Finca renders its local visual assets and interactive scenes', async t => {
  const engines = require('playwright');
  const engine = process.env.FINCA_BROWSER || 'chromium';
  const base = await serve(t);
  const browser = await engines[engine].launch({
    timeout:20000,
    executablePath:engine==='chromium' && process.env.CHROMIUM_PATH || undefined
  });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport:{ width:1440, height:900 }, reducedMotion:'reduce' });
  const issues = new Set(), loaded = new Set();
  page.on('pageerror', e => issues.add(e.message));
  page.on('console', m => { if (m.type()==='error') issues.add(m.text().slice(0,200)); });
  page.on('requestfailed', r => issues.add(r.url().slice(0,160)));
  page.on('response', r => {
    if (!r.ok() || !r.url().startsWith(base)) issues.add(r.status()+' '+r.url().slice(0,160));
    else loaded.add(r.url().slice(base.length));
  });
  const tick = () => page.evaluate(() => new Promise(done =>
    requestAnimationFrame(() => requestAnimationFrame(() => done()))));
  const click = selector => page.locator(selector).first().click();
  const isClean = () => assert.deepEqual([...issues], []);
  const checkSVG = async () => {
    const errors = await page.evaluate(() => {
      const errors = [];
      for (const el of document.querySelectorAll('svg, svg *')) {
        for (const attr of el.attributes) {
          if (/undefined|NaN|Infinity/.test(attr.value) && !attr.value.startsWith('data:'))
            errors.push(el.tagName+' '+attr.name+'='+attr.value.slice(0,80));
          const id = attr.value.match(/^url\(#(.+)\)$/)?.[1] ||
            (attr.name==='href' && attr.value.startsWith('#') && attr.value.slice(1));
          if (id && !document.getElementById(id)) errors.push('Missing #'+id);
        }
      }
      return errors;
    });
    assert.deepEqual(errors, []);
    isClean();
  };

  await page.goto(base+'index.html');
  await t.test('title, new game, all original portraits and local fonts', async () => {
    assert.equal(await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.fonts].map(font => font.load()));
      await Promise.all(finca.portraits.map(src => {
        const image = new Image(); image.src=src; return image.decode();
      }));
      return [...document.fonts].filter(f => f.status==='loaded').length;
    }), fonts.length);
    await click('[data-ts=new]');
    await page.fill('#npName', 'María');
    await page.fill('#npFarm', 'La Esperanza');
    await click('[data-m=new]');
    await page.waitForSelector('#hud', {state:'visible'});
    await page.evaluate(() => finca.pause());
    assert.deepEqual(await page.evaluate(() => finca.farm), ['La Esperanza',64,0,0]);
    await click('[data-t=soil]');
    await click('[data-t=build]');
    await click('[data-t=inspect]');
    await checkSVG();
  });

  await t.test('leaf, pest, humidity and fermentation lessons', async () => {
    await page.evaluate(() => finca.openElder());
    for (const kind of ['leaf','enemy','barn','pilon']) {
      await page.evaluate(kind => finca.lesson(kind),kind);
      assert.ok(await page.locator('#elder svg image').count());
      await checkSVG();
    }
    await page.evaluate(() => finca.closeElder());
  });

  await t.test('small screens keep the lesson controls live as the thermometer moves', async () => {
    await page.setViewportSize({width:390,height:844});
    await page.evaluate(() => finca.openElder());
    const list=page.locator('#elder .elist');
    assert.equal(await list.isVisible(),false);
    await click('#elder .lesson-picker');
    assert.equal(await list.isVisible(),true);
    await click('#elder [data-lesson="1"]');
    assert.equal(await list.isVisible(),false);
    await page.evaluate(() => finca.lesson('pilon'));
    const turn=page.locator('#elder [data-g=turn]');
    const hand=page.locator('#elder .dial-hand');
    await turn.focus();
    await page.waitForFunction(angle => document.querySelector('#elder .dial-hand')
      .getAttribute('transform')!==angle,await hand.getAttribute('transform'));
    assert.ok(await turn.evaluate(el => document.activeElement===el));
    await page.keyboard.press('Enter');
    assert.match(await page.locator('.pilon-readings').textContent(), /turns 1/);
    await page.evaluate(() => finca.closeElder());
    await page.setViewportSize({width:1440,height:900});
    isClean();
  });

  await t.test('world save loads again with the city, shops and inventory', async () => {
    await page.reload();
    await click('[data-ts=load]');
    await click('.test-starts summary');
    await click('[data-m=devworld]');
    await page.waitForFunction(() => finca.farm[1]===96 && !document.querySelector('#menu.show'));
    await page.evaluate(() => finca.pause());
    await click('#saveBtn');
    await page.waitForFunction(() => JSON.parse(localStorage.getItem('finca:index')).length===2);
    const world = await page.evaluate(() => finca.farm);
    assert.deepEqual(world.slice(1),[96,1,2]);
    await page.reload();
    await click('[data-ts=load]');
    await click('[data-m=load]');
    await page.waitForSelector('#hud', {state:'visible'});
    await page.evaluate(() => finca.pause());
    assert.deepEqual(await page.evaluate(() => finca.farm),world);
    isClean();
  });

  await t.test('weather, responsive controls and clickable island destinations', async () => {
    const skies = new Set();
    for (const weather of ['Sunny','Cloudy','Rain','Storm']) {
      await page.evaluate(name => finca.weather(name), weather);
      await tick();
      await page.waitForFunction(name => document.querySelector('#wx').textContent===name, weather);
      const pixels = await page.screenshot({ clip:{ x:620,y:356,width:180,height:100 } });
      skies.add(createHash('sha256').update(pixels).digest('hex'));
    }
    assert.equal(skies.size,4);
    for (const [width,height] of [[320,640],[390,844],[844,390],[1024,768],[1280,720],[1440,900]]) {
      await page.setViewportSize({width,height});
      await tick();
      const outside = await page.evaluate(() => [...document.querySelectorAll(
        '#hud button, #toolbar button, #map-controls button')].filter(b => {
        const r=b.getBoundingClientRect();
        return r.width && (r.x<0 || r.y<0 || r.right>innerWidth || r.bottom>innerHeight);
      }).map(b => b.title || b.textContent));
      assert.deepEqual(outside,[], 'Buttons outside '+width+' × '+height);
      await click('[data-map=atlas]');
      await tick();
      const [x,y] = await page.evaluate(() => finca.destination('Puerto Celeste'));
      await page.mouse.click(x,y);
      assert.ok(await page.evaluate(() => finca.zoom>.55), 'Travel at '+width+' × '+height);
    }
    await page.evaluate(() => finca.weather('Sunny'));
    isClean();
  });

  await t.test('Operations links, illustrated building sections and ledger', async () => {
    await click('#opsBtn');
    const tab = name => click('#ops [data-act=tab][data-x='+name+']');
    await tab('farm');
    assert.equal(await page.locator('#ops .panorama svg image').count(),4);
    for (const key of ['workshop','sales']) {
      await tab(key);
      const entry = page.locator('#ops .enter-room');
      await entry.focus();
      await page.evaluate(() => finca.refreshOps());
      assert.ok(await entry.evaluate(el => document.activeElement===el));
      await entry.click();
      const room = await page.locator('#scene.show').getAttribute('data-kind');
      assert.equal(room, key==='sales'?'stand':'workshop');
      await checkSVG();
      await page.keyboard.press('Escape');
    }
    for (const key of ['market','growth','finance']) {
      await tab(key);
      await checkSVG();
    }
    await click('#ops [data-ops-close]');
  });

  await t.test('the thirteen buildings on the island open their own stores', async () => {
    const shops=await page.evaluate(() => finca.localShops());
    assert.equal(new Set(shops).size,13);
    for (const [width,height] of [[390,844],[1440,900]]) {
      await page.setViewportSize({width,height});
      await tick();
      for (const id of shops) {
        await page.evaluate(id => finca.focusShop(id),id);
        await tick();
        await page.mouse.click(width/2,height/2);
        assert.equal(await page.evaluate(() => finca.shopId),id,'Store '+id+' at width '+width);
        await page.evaluate(() => finca.closeScene());
      }
    }
    isClean();
  });

  await t.test('all listing fronts and the two stages of the San Rafael shop', async () => {
    const ids = await page.evaluate(() => finca.listings);
    const streets = new Set();
    for (const id of ids) {
      await page.evaluate(id => finca.openListing(id), id);
      if (id===1) await click('#scene [data-x=street]');
      const street = page.locator('.sceneart image[href^="art/streets/"]').first();
      const src = await street.getAttribute('href');
      streets.add(src);
      await page.evaluate(async src => {
        const image = new Image(); image.src=src; await image.decode();
      }, src);
      await checkSVG();
    }
    assert.equal(streets.size,25);
    assert.ok(streets.has('art/streets/ibarra.webp'));
    await page.evaluate(() => finca.openListing(20));
    await click('#scene [data-act=c_buy]');
    await page.evaluate(() => finca.pause());
    await click('#scene [data-x=street]');
    assert.ok(await page.locator('.sceneart image[href="art/streets/real.webp"]').count());
    await checkSVG();
  });

  await t.test('live shop redesign, all interiors, stock, staff and other tabs', async () => {
    await page.evaluate(() => finca.openShop(1));
    for (const tab of ['stock','staff','marketing','books','design']) {
      await click('#scene [data-sc='+tab+']');
      await checkSVG();
    }
    await click('#scene [data-act=c_plan]');
    const fit = x => click('#scene [data-act=c_fit][data-x="'+x+'"]');
    const styles = await page.evaluate(() => finca.styles);
    assert.equal(styles.length,5);
    for (const style of styles) {
      await fit('style:'+style);
      assert.ok(await page.locator('.sceneart image[href="art/scenes/'+style+'.webp"]').count());
      await checkSVG();
    }
    for (const option of ['wall:flamingo','trim:cobalt','awn:navy','facade:restored','sign:brass'])
      await fit(option);
    assert.equal(await page.evaluate(() => finca.plan.wall),'flamingo');
    assert.equal(await page.locator('.sceneart .canopy').count(),2);
    assert.match(await page.locator('.sceneart .sign').textContent(),/Casa Esperanza/);
    await click('#scene [data-x=inside]');
    await page.locator('.sceneart .hot[data-s=books]').first().press('Enter');
    assert.ok(await page.locator('.tabs .on[data-sc=books]').count());
    await checkSVG();
  });

  await t.test('workshop, stand, blending table and brand studio', async () => {
    for (const kind of ['workshop','stand']) {
      await page.evaluate(name => finca.openScene(name),kind);
      const tabs = page.locator('#scene .sceneside .tabs [data-sc]');
      for (const tab of await tabs.evaluateAll(els => els.map(el => el.dataset.sc))) {
        await click('#scene [data-sc="'+tab+'"]');
        await checkSVG();
      }
    }
    await page.evaluate(() => finca.keeper(false));
    assert.ok(await page.locator('.sceneart image[href$="/closed.webp"]').count());
    await page.evaluate(() => { finca.keeper(true); finca.closeScene(); finca.openBench(); });
    await page.locator('.bench-art').waitFor({state:'visible'});
    await page.locator('.bench-art').evaluate(image => image.decode());
    await page.evaluate(() => finca.closeBench());
    await click('#brandBtn');
    await page.fill('[data-bi=name]', 'Finca de las Palmas y el Sol');
    await click('[data-br=font][data-v="Rye"]');
    for (const layout of ['arc','below','banner']) {
      await click('[data-br=layout][data-v='+layout+']');
      await checkSVG();
    }
    await page.keyboard.press('Escape');
  });

  await t.test('all six international ports', async () => {
    await page.evaluate(() => finca.openWorld());
    const markets = await page.evaluate(() => finca.markets);
    assert.equal(markets.length,6);
    for (const market of markets) {
      await click('.port[data-x="'+market+'"]');
      assert.equal(await page.evaluate(() => finca.selectedMarket()),market);
      await checkSVG();
    }
  });

  await t.test('every local image is requested by the game and decodes successfully', async () => {
    isClean();
    assert.deepEqual([...art,...fonts].filter(file => !loaded.has(file)),[]);
    const {count,sprites} = await page.evaluate(async files => {
      // Square WebP sheets (except the two terrain textures) have 3 × 3
      // cutouts. One blank cell can hide a tool or a character even when
      // the file decodes successfully.
      const canvas=document.createElement('canvas');
      canvas.width=canvas.height=99;
      const ctx=canvas.getContext('2d',{willReadFrequently:true});
      let sprites=0;
      for (const file of files) {
        const image = new Image();
        image.src=file;
        await image.decode();
        if (!image.naturalWidth || !image.naturalHeight) throw new Error('Empty image: '+file);
        if (file.endsWith('.webp') && image.naturalWidth===image.naturalHeight &&
            !['art/map/meadow.webp','art/map/water.webp'].includes(file)) {
          ctx.clearRect(0,0,99,99);
          ctx.drawImage(image,0,0,99,99);
          for (let frame=0; frame<9; frame++) {
            const {data}=ctx.getImageData(33*(frame%3),33*Math.floor(frame/3),33,33);
            let solid=0;
            for (let p=3;p<data.length;p+=4) if (data[p]>100) solid++;
            if (solid<50) throw new Error('Empty sprite '+frame+' in '+file);
            sprites++;
          }
        }
      }
      return {count:files.length,sprites};
    }, art);
    t.diagnostic(count+' images, '+sprites+' sprite cells and '+fonts.length+' font files verified.');
    isClean();
  });
});
