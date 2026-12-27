"""Capture the in-game rig from repeatable angles in the two real renderers.

npm run build:qa
python3 tests/character-browser.py --backend gpu
python3 tests/character-browser.py --poses crouch,low,creep --angles 0,45,90,180 --elevation 10
python3 tests/character-browser.py --teams alpha,bravo,guard,scout --poses idle --crop head

A stopped clock makes the captures deterministic. Use run-benchmark.py for FPS.
"""
from base64 import b64decode
from argparse import ArgumentParser, RawDescriptionHelpFormatter
from pathlib import Path
from itertools import product
import json
import os
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

READY = """()=>{
  const {env}=testGame.view,atlas=env.uniforms.fieldAtlas
  return (!atlas||atlas.value?.userData.ready)&&env.surface.userData.ready&&env.relief.userData.ready&&
    env.cover.pines.material.uniforms.map.value.image?.width&&
    env.terrain.material.uniforms.ground.value.image?.width&&
    env.sky.material.uniforms.skyMap.value.image?.width
}"""

SETUP = """({backend,quality,studio})=>{
  const g=testGame
  Object.assign(g.settings,{backend,quality,adaptive:false,motion:false,mute:true,fov:67})
  g.input.unlocked=true
  g.start(g.original,0,true)
  const {view:v,sim:s}=g,r=v.renderer,p=s.players[0]
  if(!!r.software!==(backend==='cpu'))throw Error('Requested renderer unavailable')
  const subjects={alpha:s.squads[0][0],bravo:s.squads[1][0],guard:s.guards[0],scout:s.prisoner}
  const initial=s.units.map(u=>({...u,x:-80,z:-80,crouch:false,yaw:0,pitch:0}))
  // Keep the actual terrain, actor shadow, sunlight, materials and resolve
  // for field captures. For silhouette checks, hide all but the actors.
  if(studio){
    if(r.software){
      const raster=r.raster.bind(r)
      r.raster=(mesh,inv,mode,kind,...rest)=>{if(kind===1)raster(mesh,inv,mode,kind,...rest)}
      r.skybox=()=>r.rgb.fill(0xff6e7476)
      r.cables=()=>{}
    }else{
      const actors=new Set(v.people.map(a=>a.root))
      const render=r.render.bind(r)
      // Three converts this sRGB value to linear before the high-quality
      // resolve pass. Match the CPU backdrop after conversion.
      r.setClearColor(0xb5b3af)
      r.render=(scene,...rest)=>{
        if(scene===v.scene)for(const obj of scene.children)if(!actors.has(obj))obj.visible=false
        render(scene,...rest)
      }
    }
  }
  const poses={
    idle:{},aim:{aim:true},crouch:{crouch:true},low:{aim:true,crouch:true},
    walk:{moving:3.95},run:{sprinting:true,moving:6.4},creep:{moving:2.25,crouch:true},
    advance:{aim:true,moving:2.25},sneak:{aim:true,moving:1.35,crouch:true},
    up:{aim:true,pitch:.35},downhill:{aim:true,pitch:-.35},
    fire:{flash:.055,aim:true},reload:{},melee:{},vault:{},hit:{},optics:{zoom:3},
    down:{hp:0,down:3},dead:{hp:0,dead:true,down:20},medic:{crouch:true,attending:p.id},
    rescue:{crouch:true}
  }
  window.capture=({team,pose,angle,elevation=0,phase,crop,lod})=>{
    const u=subjects[team]
    if(!u||!poses[pose])throw Error('Unknown team / pose: '+team+' / '+pose)
    for(const unit of s.units)Object.assign(unit,initial[unit.id])
    v.load(s,0,g.settings)
    // Preserve projected standing height across test resolutions. The
    // game chooses the level before applying the inspection lens.
    const yaw=angle*Math.PI/180,d=[quality==='native'?4:4.4,13,32][lod]*v.canvas.height/800
    Object.assign(u,{x:0,z:14.5,yaw},poses[pose])
    // Remaining timers are in game seconds. The arc is the parabolic lift
    // used by advanceVault. Keep the camera centred on the current frame.
    if(pose==='reload')u.reload=2.15*(1-phase)
    if(pose==='melee')u.melee=.72*(1-phase)
    if(pose==='hit')u.hit=.55*(1-phase)
    if(pose==='vault'&&phase<1){
      // Rotate a real crossing around the subject so the field camera and
      // lighting match the other poses at any angle and point in the arc.
      const path=s.world.vaultPath({x:7.35,z:15.81},0)
      const progress=phase*phase*(3-2*phase),distance=path.start.z-path.end.z
      const point=t=>({x:u.x+Math.sin(yaw)*t*distance,z:u.z-Math.cos(yaw)*t*distance})
      u.vault={start:point(-progress),end:point(1-progress),elapsed:.7*phase,lift:path.lift}
      u.lift=path.lift*4*phase*(1-phase)
    }
    s.release=pose==='rescue'?{helper:u.id,side:0,elapsed:phase*2}:null
    if(pose==='medic')Object.assign(p,{reviver:u.id,revive:phase*5})
    const a=v.people[u.id]
    a.lastTime=-1;a.step=phase
    v.clock=2.4
    // Look north-to-south at a subject on the village approach. The
    // observer's zoom suppresses the first-person weapon without hiding
    // any part of the subject. Alpha and Bravo keep their own dyes.
    const input={yaw:Math.PI,pitch:0,aim:false}
    Object.assign(p,{x:u.x,z:u.z-d,zoom:1,lift:-.62})
    // The QA lens leaves the gameplay FOV and range-based detail policy intact.
    const lens=(span,range=d)=>{
      v.camera.zoom=2*range*Math.tan(g.settings.fov*Math.PI/360)/span
      v.camera.updateProjectionMatrix()
    }
    lens(2.4)
    v.remember()
    v.render(0,input)
    if(!a.root.visible||a.level!==lod)throw Error('Incorrect actor visibility or level: '+a.level)
    const mesh=a.levels[lod],geom=mesh.geometry,attr=geom.attributes
    if(!attr.position.array.every(Number.isFinite)||!attr.normal.array.every(Number.isFinite))
      throw Error('Nonfinite geometry')
    // Include attachments in the bounds. An invalid sheath or optic can
    // escape the frame even when the skinned character is perfectly valid.
    const bones=a.rig.lods[lod].bones,point=v.camera.position.clone()
    const eachPoint=visit=>a.root.traverseVisible(part=>{
      if(!part.isMesh)return
      const pos=part.geometry.attributes.position
      for(let i=0;i<pos.count;i++){
        point.fromBufferAttribute(pos,i).applyMatrix4(part.matrixWorld)
        if(!(point.distanceToSquared(a.root.position)<=9))throw Error('Invalid character or attachment extent')
        // Follow the head bone through leans and turns in portrait mode.
        if(crop==='body'||(part===mesh&&bones[4*i]===5))visit(point)
      }
    })
    let left=Infinity,right=-Infinity,top=-Infinity,bottom=Infinity,front=Infinity,back=-Infinity
    eachPoint(point=>{
      left=Math.min(left,point.x);right=Math.max(right,point.x)
      top=Math.max(top,point.y);bottom=Math.min(bottom,point.y)
      front=Math.min(front,point.z);back=Math.max(back,point.z)
    })
    p.x=(left+right)/2
    const tilt=elevation*Math.PI/180,c=Math.cos(tilt),sn=Math.sin(tilt)
    const depth=(front+back)/2-p.z,range=depth/c
    const center=(top+bottom)/2-(crop==='head'?.043:crop==='chest'?.295:0)
    input.pitch=-tilt
    p.lift+=center+depth*Math.tan(tilt)-v.camera.position.y
    let span=crop==='head'?.51:crop==='chest'?1.06:2.15
    if(crop==='body')eachPoint(point=>{
      const y=point.y-center,z=point.z-p.z-depth
      const extent=Math.max(Math.abs(point.x-p.x)/v.camera.aspect,Math.abs(y*c+z*sn))
      span=Math.max(span,2.26*extent*range/(range+z*c-y*sn))
    })
    lens(span,range)
    v.remember()
    v.render(0,input)
    if(a.level!==lod||!mesh.visible||v.people.filter(a=>a.root.visible).length!==1)
      throw Error('Inspection lens changed the visible level or actor count')
    if(!r.software&&r.getContext().getError())throw Error('WebGL error')
    if(crop==='body'){
      let extent=0
      eachPoint(point=>{
        point.project(v.camera)
        extent=Math.max(extent,Math.abs(point.x),Math.abs(point.y))
      })
      if(!(extent>.25&&extent<=1))throw Error('Bad framing at '+pose+' / '+angle+': '+extent)
    }
    return {image:v.canvas.toDataURL().split(',')[1],clip:a.clip,level:a.level,
      triangles:geom.index.count/3,vertices:attr.position.count}
  }
}"""

def sheet(files, output, cols):
    with Image.open(files[0]) as pic:
        thumb = pic.convert('RGB')
    thumb.thumbnail((390, 510))
    w, h = thumb.size
    cols = min(cols, len(files))
    grid = Image.new('RGB', (cols*w, ((len(files)+cols-1)//cols)*(h+26)), '#191d1d')
    draw = ImageDraw.Draw(grid)
    for i, file in enumerate(files):
        x, y = i%cols*w, i//cols*(h+26)
        with Image.open(file) as pic:
            grid.paste(pic.convert('RGB').resize((w,h), Image.Resampling.LANCZOS), (x,y))
        draw.text((x+9,y+h+6),file.stem,fill='#dbdfd8')
    grid.save(output)

def main():
    arg = ArgumentParser(description=__doc__,formatter_class=RawDescriptionHelpFormatter)
    arg.add_argument('--file', type=Path, default=Path(__file__).with_name('fixture.html'))
    arg.add_argument('--folder', type=Path, default=Path('reports/characters'))
    arg.add_argument('--backend', choices=['cpu','gpu'], default='cpu')
    arg.add_argument('--quality', choices=['native','high'], default='high',
        help='native for High · Fast or high for High. Both keep a fixed pixel count.')
    arg.add_argument('--field', action='store_true', help='keep the game environment')
    arg.add_argument('--teams', default='alpha', help='comma-separated alpha,bravo,guard,scout')
    arg.add_argument('--poses', default='idle,low',
        help='comma-separated idle,aim,crouch,low,walk,run,creep,advance,sneak,up,downhill,fire,reload,melee,vault,hit,optics,down,dead,medic,rescue')
    arg.add_argument('--angles', default='0,45,90,180')
    arg.add_argument('--elevation', type=float, default=0, help='camera elevation in degrees')
    arg.add_argument('--phase', type=float, default=.25, help='stride or action progress from 0 to 1')
    arg.add_argument('--crop', choices=['body','chest','head'], default='body')
    arg.add_argument('--lod', choices=[0,1,2], type=int, default=0)
    arg.add_argument('--width', type=int, default=640)
    arg.add_argument('--height', type=int, default=800)
    args = arg.parse_args()
    out = args.folder / args.backend
    out.mkdir(parents=True,exist_ok=True)
    errors, files, results = [], [], {}
    angles = [float(a) for a in args.angles.split(',')]
    if not 0<=args.phase<=1:
        arg.error('Use a phase between 0 and 1')
    if not -60<=args.elevation<=60:
        arg.error('Use an elevation between -60 and 60 degrees')
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),
            headless=True, args=['--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
        page = browser.new_page(viewport={'width':args.width,'height':args.height})
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', lambda m: errors.append(m.text[:2000]) if m.type=='error' else None)
        page.add_init_script('window.requestAnimationFrame=()=>0')
        page.route('https://ridgeline.test/', lambda r: r.fulfill(body=args.file.read_text(),content_type='text/html;charset=utf-8'))
        page.goto('https://ridgeline.test/')
        page.evaluate(SETUP,dict(backend=args.backend,quality=args.quality,studio=not args.field))
        page.wait_for_function(READY,polling=50)
        for team, pose, angle in product(args.teams.split(','), args.poses.split(','), angles):
            label = f'{team}-{pose}-{angle:g}'
            result = page.evaluate('a=>capture(a)',dict(team=team,pose=pose,angle=angle,
                elevation=args.elevation,phase=args.phase,crop=args.crop,lod=args.lod))
            assert not errors, errors
            file = out/(label+'.png')
            file.write_bytes(b64decode(result.pop('image')))
            with Image.open(file) as pic:
                assert max(hi-lo for lo,hi in pic.convert("RGB").getextrema())>35, "Blank frame "+label
            files.append(file)
            results[label] = result
            print(label,result,flush=True)
        browser.close()
    (out/'poses.json').write_text(json.dumps(results,indent=2)+'\n')
    sheet(files, out/'sheet.png', len(angles))
    print(out/'sheet.png')

if __name__=='__main__':
    main()
