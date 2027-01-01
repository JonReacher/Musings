import { forgeView, type Work } from './forge-view'

export const bevelDegrees = (angle: number) => angle * .4

export function grindScene(host: HTMLElement, bands: {angle:number, bronzeAngle:number}, work: Work) {
  const view = forgeView(host, 'wheel', work)
  // The perspective of the stone foreshortens the bevel. Keep a true
  // side-on angle indicator next to it using the actual challenge bands.
  const radial = (value: number) => {
    const a = bevelDegrees(value) * Math.PI / 180
    return (100 - 91 * Math.cos(a)) + ' ' + (71 - 91 * Math.sin(a))
  }
  const sector = (half: number) => 'M100 71 L' + radial(50 - half) + ' A91 91 0 0 1 ' + radial(50 + half) + 'Z'
  host.insertAdjacentHTML('beforeend', `<svg class="pitch" viewBox="0 0 108 79" aria-hidden="true">
    <path d="M9 71 H100 L${radial(100)}" fill="none" stroke="#ecc790" opacity=".55"/>
    <path d="${sector(bands.bronzeAngle)}" fill="#ab5832"/>
    <path d="${sector(bands.angle)}" fill="#ffb636"/>
    <path class="pointer" d="M100 71 H6" stroke="#fffbe5" stroke-width="3"/>
    <circle cx="100" cy="71" r="4" fill="#fbdc9f"/>
  </svg>`)
  const pointer = host.querySelector('.pointer')!
  return {
    draw(section: number, value: number, contact: boolean, elapsed: number, position: number) {
      const angle = bevelDegrees(value)
      pointer.setAttribute('transform', 'rotate(' + angle + ' 100 71)')
      view.grind(section, angle, contact, elapsed, position)
    },
    dispose: view.dispose,
  }
}
