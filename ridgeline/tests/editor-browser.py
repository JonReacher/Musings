"""Run with python3 tests/editor-browser.py after node build.mjs --qa."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

FIXTURE = Path(__file__).with_name("fixture.html")
BOOT = """
const saved = {}
Object.defineProperty(window, 'localStorage', {value: {
  setItem(k,v){saved[k]=v},getItem(k){return saved[k]??null}
}})
window.requestAnimationFrame = () => 0
const controller = {buttons: [], axes: []}
Object.defineProperty(navigator, 'getGamepads', {value: () => [controller]})
window.poll = (buttons=[],axes=[]) => {
  controller.buttons = Array.from({length:17}, (_,i)=>({pressed:buttons.includes(i)}))
  controller.axes = axes
  testGame.input.poll(.04)
}
"""


def exercise(tab):
    errors = []
    tab.on("pageerror", lambda e: errors.append(str(e)))
    html = FIXTURE.read_text().replace("<head>", "<head><script>" + BOOT + "</script>", 1)
    # Transfer the full standalone game through Playwright before applying
    # the shorter interaction deadline to clicks, drags and key presses.
    tab.set_content(html, timeout=30000)
    tab.add_style_tag(content="*{transition:none!important;animation:none!important}")
    js, key, mouse = tab.evaluate, tab.keyboard.press, tab.mouse
    js("document.fonts.ready")
    # Isolate the editor from GPU and pointer-lock availability.
    js("""window.g=testGame; g.settings.backend='cpu'; g.settings.mute=true; g.input.unlocked=true
          g.view={backend:g.settings.backend,forced:false,budget:{resetClock(){}},feedback:{reset(){}},
            load(){},clear(){},revealWorld(){this.revealed=true}}""")

    def act(action):
        tab.locator(f'[data-do="{action}"]').first.click()

    def tool(name):
        tab.locator(f'[data-kind="{name}"]').click()

    def point(x, z):
        r = tab.locator("#ed-map").bounding_box()
        return r["x"] + (80 + x) * r["width"] / 160, r["y"] + (80 + z) * r["height"] / 160

    def drag(x, z, end_x, end_z):
        mouse.move(*point(x, z))
        mouse.down()
        mouse.move(*point(end_x, end_z), steps=14)
        mouse.up()

    def pad(button, axes=()):
        js("([b,a]) => {poll([b],a);poll()}", [button, list(axes)])

    act("editor")
    assert js("g.editor.map.name !== g.original.name")
    for width, height in [(1920, 1080), (1440, 900), (1366, 768), (1280, 720), (1024, 768), (1024, 600)]:
        tab.set_viewport_size({"width": width, "height": height})
        for query in ["#screen", ".ed-palette", ".ed-inspector"]:
            assert tab.locator(query).evaluate("el => el.scrollHeight === el.clientHeight && el.scrollWidth === el.clientWidth"), (width, query)
    tab.set_viewport_size({"width": 1280, "height": 720})
    act("ed-new")
    assert js("g.editor.map.items.length") == 4
    tool("cabin")
    key("r")
    key("]")
    tab.locator("#ed-name").fill("Two passes")
    mouse.click(*point(-9, 56))
    assert js("g.editor.map.name") == "Two passes"
    assert not js("g.editor.status.ok")
    act("ed-test")
    assert js("g.screen === 'editor' && g.editor.zoom === 2")
    act("ed-fit")
    key("x")
    mouse.click(*point(-9, 56))
    assert js("g.editor.status.ok && g.editor.map.items.length === 4")
    key("Control+z")
    assert not js("g.editor.status.ok")
    key("Control+Shift+z")
    tool("patrol")
    mouse.click(*point(10, -25))
    mouse.click(*point(20, -25))
    key("v")
    drag(20, -25, 30, -25)
    key("ArrowRight")
    assert js("g.editor.map.items.at(-1).to.x") == 31
    tool("fir")
    drag(15, 6, 48, 6)
    assert js("g.editor.map.items.length") > 9
    key("Control+z")
    assert js("g.editor.map.items.length") == 5
    tool("road")
    for z in [50, 30, 10, 10]:
        mouse.click(*point(0, z))
    mouse.click(*point(0, 40))
    act("ed-insert")
    drag(0, 40, -8, 40)
    assert js("g.editor.map.roads[0][1].x") == -8
    # Both static targets survive save, JSON round-trip and a real playtest.
    tool("truck")
    mouse.click(*point(-30, -5))
    tool("armor")
    key("r")
    key("]")
    mouse.click(*point(32, 6))
    assert js("g.editor.map.items.at(-1).k === 'armor' && g.editor.map.items.at(-1).r === 1 && g.editor.map.items.at(-1).s > 1")
    assert js("g.editor.status.ok")
    act("ed-save")
    assert js("g.choice === 1 && g.library.length === 2")
    original = js("g.editor.map")
    with tab.expect_download() as export:
        act("ed-export")
    assert export.value.suggested_filename == "ghost-commander-two-passes.json"
    assert json.loads(export.value.path().read_text()) == original
    act("ed-new")
    tab.locator("#ed-file").set_input_files({
        "name": "rescue.json", "mimeType": "application/json", "buffer": json.dumps(original).encode()
    })
    tab.wait_for_function("g.editor.map.name === 'Two passes'", polling=25)
    assert js("g.editor.map") == original

    # Select the guard tool on a controller, turn east, place, inspect and undo.
    for button in [13, 13, 13, 0, 3]:
        pad(button)
    assert js("g.editor.tool") == "guard"
    pad(7, [0, 0, 1, 1])
    pad(6)
    assert js("g.editor.selection === 'guard' && g.editor.map.items.at(-1).r === 1")
    pad(2)
    assert js("g.editor.map") == original
    tool("guard")
    mouse.click(*point(-24, 18))
    act("ed-save")
    act("ed-save-copy")
    assert js("g.choice === 2 && g.library.length === 3")
    current = js("g.editor.map")
    act("ed-test")
    act("deploy")
    assert js("g.screen") == "game"
    assert js("g.sim.map") == current
    assert js("g.sim.vehicles.map(v => [v.k,v.integrity])") == [["truck", 1], ["armor", 2]]
    key("Escape")
    assert js("g.screen==='pause' && g.view.revealed")
    act("leave")
    assert js("g.screen") == "editor"
    assert js("g.editor.map") == current
    assert "Rotate" in tab.locator("#ed-hints").text_content()
    act("ed-open")
    tab.locator('[data-do="ed-load"]').nth(1).click()
    assert js("g.editor.map") == original
    key("Escape")
    js("g.editor=null")
    act("editor")
    assert js("g.editor.map") == original
    # This Studio file fits the portable limit only without indentation.
    # Keep the height run and the author's note intact on a return trip.
    graded = dict(original, name="Terraces", version=2, landform={
        "size":512, "base":"rolling", "seed":19, "relief":90,
        "edits":[[0]+[1234]*45000], "note":{"site":"west"}
    })
    file = json.dumps(graded, separators=(',', ':')).encode()
    assert len(file) <= 512*1024 < len(json.dumps(graded, indent=2))
    for _ in range(2):
        act("ed-new")
        tab.locator("#ed-file").set_input_files({
            "name":"terraces.json", "mimeType":"application/json", "buffer":file
        })
        tab.wait_for_function("g.editor.map.name === 'Terraces'", polling=25)
        with tab.expect_download() as export:
            act("ed-export")
        file = export.value.path().read_bytes()
        assert len(file) <= 512*1024 and json.loads(file) == graded
    assert not errors, errors


if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"), headless=True)
        page = browser.new_page(viewport={"width": 1366, "height": 768})
        page.set_default_timeout(5000)
        exercise(page)
        browser.close()
        print("Mission editor browser checks passed")
