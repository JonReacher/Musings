import { supportingPortrait, loadBuyerPortraits } from './buyer-portraits'
import { commissionDemo } from './storage'
import { pauseMusicFor } from './soundtrack'
import { Matrix3, Vector3, type Mesh, type ShaderMaterial } from 'three'
import { guardX, metresPerUnit, sword } from './sword'
import { hasMeasurements } from './forge-specs'
import { replayBout } from './sword-bout'
import { createPlayer, duration } from './encounters/player'

// Only the two swords explicitly used in combat have an encounter. The
// delivered piece is the snapshot. Playing a film never calls deliver().
function encounter(piece) {
  if (piece.type !== 0 || piece.parts?.length !== 4 || !piece.verdict) return
  if (!['hammer', 'quench', 'grind'].every((key) => Number.isFinite(piece.results?.[key]?.score))) return
  const sport = piece.patronId === 'mara' && piece.title === 'Last Crossing'
  if (!sport && !(piece.patronId === 'iven' && piece.title === 'First Light')) return

  const measured = hasMeasurements(piece)
  const bout = replayBout(sport, piece)
  const { film, action, observations } = bout
  const { win } = film
  const intent = measured ? piece.plan.intent : 0
  const need = sport ? 0 : 1
  const notes = measured ? [need, intent === need ? 1 - need : intent, 4].map(i => observations[i]) : observations
  const result = sport
    ? win
      ? 'Won the final 2–1'
      : 'Lost the final 1–2'
    : win
      ? 'The patrolman survived'
      : 'The patrolman fell'
  return {
    film,
    result,
    action,
    notes,
    maraDemo: sport && commissionDemo === 'last-crossing',
    fighter: 'fighter' in bout ? bout.fighter : undefined,
    witness: !sport && !win,
    measured,
    label: sport ? 'Watch final' : 'Watch fight',
    title: sport ? 'Marl Ford · Tournament final' : 'Blackthorn Wood · Ambush',
    fighters: sport ? ['Mara’s brother', 'Sir Beran'] : ['Iven’s patrolman', 'Will Fen'],
  }
}

// The inspection model lies along X. Copy child transforms only, never
// the viewer's current pan, zoom or spin. The grip becomes the rig origin.
// Preserve the blade outline, swept guard, dye, pommel and finish. Tiny
// engraved wires and the spiral grip stitching are below a pixel in combat.
function weaponMesh(arm: number, measured: boolean) {
  const v: number[] = [],
    ix: number[] = []
  const p = new Vector3(),
    n = new Vector3(),
    normal = new Matrix3()
  const scale = measured ? metresPerUnit : arm / 8.15
  for (const part of sword.children as Mesh[]) {
    if (!part.visible || part.userData.engraving) continue
    const geo = part.geometry,
      { position, normal: norm } = geo.attributes
    if (!position || !norm || (part.userData.slot === 2 && position.count > 2000)) continue
    part.updateMatrix()
    normal.getNormalMatrix(part.matrix)
    const material = part.material as ShaderMaterial
    const tint = material.uniforms?.tint?.value?.clone().convertLinearToSRGB()
    const kind = part.userData.slot === 2 ? 6 : part.userData.slot === 0 ? 1 : 3
    const offset = v.length / 12
    for (let i = 0; i < position.count; i++) {
      p.fromBufferAttribute(position, i).applyMatrix4(part.matrix)
      n.fromBufferAttribute(norm, i).applyNormalMatrix(normal)
      v.push(
        p.y * scale,
        p.z * scale,
        measured ? (p.x - guardX) * scale + .074 : (p.x + 3.15) * scale,
        n.y,
        n.z,
        n.x,
        0,
        0,
        tint?.r ?? 0.29,
        tint?.g ?? 0.21,
        tint?.b ?? 0.13,
        kind,
      )
    }
    const index = geo.getIndex()
    for (let i = 0; i < (index?.count ?? position.count); i++) ix.push(offset + (index ? index.getX(i) : i))
  }
  return { v: new Float32Array(v), ix: new Uint16Array(ix) }
}

export function offerReplay(
  panel: HTMLElement,
  piece,
  dialog: HTMLDialogElement,
  article: HTMLElement,
  sound: () => boolean,
  source: 'delivery' | 'collection' = 'collection',
) {
  const match = encounter(piece)
  if (!match) return
  const launch = document.createElement('button')
  launch.id = 'watchEncounter'
  launch.textContent = match.label + ' · ' + match.title.split(' · ')[0]
  panel.querySelector('#back')!.before(launch)
  const watch = () => {
    const { film, title, fighters, result, action, notes, witness } = match
    article.className = match.maraDemo ? 'encounter maraDemo' : 'encounter'
    article.innerHTML = `<small>${title}</small>
    <div class="sides"><strong>◆ ${fighters[0]} · Your sword</strong><span>${fighters[1]} ◆</span></div>
    <canvas role="img" aria-label="${fighters[0]} in green against ${fighters[1]} in red"></canvas>
    <div class="playback"><button id="runFilm" disabled>Loading…</button>
    <input aria-label="Fight timeline" type="range" min="0" max="${duration * 1000}" step="1" disabled>
    <button id="filmSound" aria-label="Fight sound"></button><button id="showResult">Report</button></div>
    <section class="boutResult" hidden aria-live="polite"><small>${result}</small>
    <p></p><div class="by"></div><div class="standing"></div></section>`
    const run = article.querySelector<HTMLButtonElement>('#runFilm')!
    const audio = article.querySelector<HTMLButtonElement>('#filmSound')!
    const seek = article.querySelector<HTMLInputElement>('input')!
    const report = article.querySelector<HTMLElement>('.boutResult')!
    const caption = article.querySelector('small')!
    const details = article.querySelector<HTMLElement>('.boutResult .by')!
    const button = article.querySelector<HTMLButtonElement>('#showResult')!
    const quote = report.querySelector('p')!
    const promise = piece.promise || piece.verdict
    if (match.maraDemo && match.fighter) {
      quote.textContent = '“' + match.fighter + '” — ' + fighters[0]
      const reply = document.createElement('p')
      reply.textContent = '“' + piece.verdict + '” — ' + piece.client
      quote.after(reply)
    } else {
      quote.textContent = '“' + action + (witness ? '' : ' ' + promise) + '” — ' +
        (witness ? 'A surviving scout' : piece.client)
    }
    details.textContent = notes.join('  ·  ')
    const award = [piece.standing > 0 && '+' + piece.standing + ' standing in ' + piece.regionId,
      piece.referral && 'Referral']
    report.querySelector('.standing')!.textContent = award.filter(Boolean).join(' · ')
    let on = sound(),
      disposed = false
    function showSound() {
      audio.textContent = on ? 'Sound on' : 'Muted'
      audio.setAttribute('aria-pressed', String(on))
    }
    function finish() {
      if (witness && report.hidden && !report.querySelector('img')) {
        quote.insertAdjacentHTML('afterbegin',supportingPortrait('scout'))
        loadBuyerPortraits(report)
      }
      report.hidden = false
      run.textContent = 'Replay'
      if (match.maraDemo) report.scrollIntoView({ block: 'nearest' })
    }
    showSound()
    const player = createPlayer(article.querySelector('canvas')!, {
      base: 'encounters/assets/',
      sets: [film.set],
      weapon: weaponMesh(film.men[0].arm, match.measured),
      sound: on,
      onFrame(t, playing) {
        seek.value = String(Math.round(t * 1000))
        const label = playing ? 'Pause' : t >= duration ? 'Replay' : 'Resume'
        if (run.textContent !== label) run.textContent = label
      },
      onEnd: finish,
    })
    function cleanup() {
      if (disposed) return
      disposed = true
      player.dispose()
      document.removeEventListener('visibilitychange', background)
      if (article.contains(run)) {
        article.replaceChildren()
        article.className = ''
      }
      if (launch.isConnected && !dialog.open) launch.focus()
    }
    function background() {
      if (document.hidden && player.playing) player.seek(player.time)
    }
    document.addEventListener('visibilitychange', background)
    dialog.addEventListener('close', cleanup, { once: true })
    dialog.showModal()
    pauseMusicFor(dialog)
    player.ready
      .then(() => {
        if (disposed || !dialog.open || !article.contains(run)) return
        run.disabled = seek.disabled = false
        player.select(film, report.hidden ? 0 : duration)
        if (report.hidden && !document.hidden) player.play()
        if (document.activeElement?.id === 'close') run.focus({ preventScroll: true })
      })
      .catch(() => {
        if (disposed) return
        caption.textContent = 'The fight could not load. Your delivery is safe.'
        run.hidden = seek.hidden = audio.hidden = true
        article.querySelector('canvas')!.hidden = true
        finish()
      })
    button.onclick = () => {
      player.seek(duration)
      finish()
    }
    run.onclick = () => {
      if (player.playing) player.seek(player.time)
      else {
        report.hidden = true
        if (match.maraDemo) dialog.scrollTop = 0
        player.play()
      }
    }
    seek.oninput = () => {
      player.seek(+seek.value / 1000)
      report.hidden = player.time < duration
    }
    audio.onclick = () => {
      on = !on
      player.setSound(on)
      showSound()
    }
  }
  launch.onclick = watch
  if (match.maraDemo && source === 'delivery') watch()
}
