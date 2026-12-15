import { destinations } from './gifts'

const positions = [
  [99, 221],
  [219, 115],
  [350, 230],
  [398, 67],
  [513, 163],
]
const woods = [
  [55, 96],
  [84, 143],
  [170, 267],
  [260, 212],
  [306, 70],
  [455, 238],
  [511, 63],
]

// Original county plate. The numbered stops correspond to the journal buttons.
export function countyMap(selected: string) {
  return `<svg viewBox="0 0 600 320" role="img" aria-label="County courier roads from River Gate to Woolford and Bellminster, then Ashwick and Highcourt">
  <defs>
    <pattern id="furrows" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(34)">
      <path d="M0 0V5" stroke="#956e35" opacity=".3"/>
    </pattern>
    <g id="elm" stroke="#49492d" fill="#a4a16a"><path d="M0 0v-10"/><path d="M0-4Q-10-4-5-12Q0-23 5-12Q10-4 0-4Z"/></g>
    <g id="copse"><use href="#elm"/><use href="#elm" x="17" y="-5"/><use href="#elm" x="9" y="8"/><use href="#elm" x="28" y="6"/></g>
  </defs>
  <g fill="none" stroke="#634624">
    <rect x="7" y="7" width="586" height="306" stroke-width="2"/><rect x="12" y="12" width="576" height="296"/>
    <path fill="url(#furrows)" d="M13 170L71 198 114 168 92 132 13 113ZM315 13L346 65 297 128 250 66 278 13ZM380 307L420 247 492 212 557 261 538 307Z"/>
    <path stroke="#7c6943" stroke-dasharray="6 3 1 3" d="M150 12L168 70 144 150 227 194 202 308M364 12L335 110 425 148 413 199 451 307"/>
    <path stroke="#487982" stroke-width="5" d="M13 271Q40 245 98 252T165 205C185 156 241 184 271 156S360 170 385 133S473 139 493 101S528 77 587 83"/>
    <path stroke="#487982" stroke-width="2" d="M205 13Q180 66 244 93T271 156M385 133Q321 130 320 185T275 307"/>
    <path stroke="#914524" stroke-width="2.5" stroke-dasharray="6 3" d="M99 221L126 172 183 149 219 115 268 103 328 115 398 67 444 89 513 163 482 191 407 211 350 230 280 264 213 234 99 221M219 115L249 144 263 181 350 230"/>
    ${woods.map(([x, y]) => `<use href="#copse" x="${x}" y="${y}"/>`).join('')}
    <g transform="translate(65 51)"><circle r="19"/><path fill="#614527" d="M0-25L5-4 24 0 4 4 0 23-4 5-24 0-5-4Z"/></g>
  </g>
  <g text-anchor="middle" fill="#382415" font-family="Georgia,serif">
    <text x="155" y="46" font-size="18" font-style="italic">The Shire</text>
    <text x="300" y="293" font-size="15">— The Post Roads —</text>
    ${destinations
      .map((d, i) => {
        const [x, y] = positions[i]
        return `<g transform="translate(${x} ${y})" data-stop="${d.id}">
        ${
          i === 4
            ? '<circle r="24" fill="#8e3021" stroke="#5e231a"/><circle r="20" fill="none" stroke="#efc378"/><path d="M-13-27L-17-40-6-34 0-45 6-34 17-40 13-27Z" fill="#b08036" stroke="#57381a"/>'
            : '<path d="M-25 1V-11L-18-18-11-11V-24L-5-32 1-24V-12L10-19 19-12V1Z" fill="#b68155" stroke="#543619"/>'
        }
        <circle r="14" fill="${selected === d.id ? '#8e3021' : '#483320'}" stroke="#ffe4a5" stroke-width="2"/>
        <text y="6" font-size="18" fill="white">${i + 1}</text>
        <text y="40" font-size="20" stroke="#f6e2af" stroke-width="5" paint-order="stroke">${d.name}</text>
      </g>`
      })
      .join('')}
  </g></svg>`
}
