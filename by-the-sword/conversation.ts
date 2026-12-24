import './conversation.css'
import { secondWatch } from './patrol'

export function patronPortrait(index: number) {
  if (index === 1) return 'mara'
  if (index === 2 || index === secondWatch) return 'iven'
}

type MasterPortrait = 'master-teaching' | 'master-edge' | 'master-proud' | 'master-wry' | 'master-edge-proud' | 'master-edge-wry'
const masterExpressions: Partial<Record<Conversation['portrait'], string>> = {
  'master-teaching': 'The master lifts his hammer.',
  'master-edge': 'The master shows you the light on the edge of a dagger.',
  'master-proud': 'The master breaks into a proud grin.',
  'master-wry': 'The master raises an eyebrow.',
  'master-edge-proud': 'The master holds up the dagger with a proud grin.',
  'master-edge-wry': 'The master raises an eyebrow over the dagger.',
}

type Conversation = {
  speaker: string
  portrait: 'iven' | 'nell' | 'mara' | 'master' | 'osric' | 'wren' | 'wulfric' | MasterPortrait
  place: string
  heading: string
  message: string
  terms: string[]
  action: string
  back?: string
  option?: { label: string; choose: () => void }
  extra?: { label: string; choose: () => void }
  confirm: () => void
  dismiss?: () => void
  required?: boolean
}

export function loadPortrait(dialog: HTMLElement, portrait: Conversation['portrait']) {
  const img = dialog.querySelector('img')!
  const expression = masterExpressions[portrait]
  const missing = () => dialog.classList.add('textOnly')
  img.onerror = missing
  if (expression) {
    img.alt = expression
    img.onerror = () => {
      img.onerror = missing
      img.alt = ''
      img.src = 'textures/portraits/master.webp'
    }
  }
  img.src = 'textures/portraits/' + portrait + '.webp'
}

function portraitDialog(talk: Pick<Conversation, 'speaker'|'portrait'|'place'|'message'|'heading'>) {
  const dialog = document.createElement('dialog')
  dialog.className = 'conversation'
  dialog.innerHTML = `<div class="likeness"><img alt=""></div>
    <div class="speech">
      <div class="account"><small></small><h2></h2><blockquote></blockquote>
        <h3></h3><div class="conditions"></div>
      </div>
      <div class="answers"></div>
    </div>`
  if (masterExpressions[talk.portrait]) dialog.classList.add('masterLesson')
  loadPortrait(dialog, talk.portrait)
  dialog.querySelector('small')!.textContent = talk.place
  dialog.querySelector('h2')!.textContent = talk.speaker
  dialog.querySelector('blockquote')!.textContent = '“' + talk.message + '”'
  dialog.querySelector('h3')!.textContent = talk.heading
  return dialog
}

// The caller owns the offer or visit. Closing a portrait never chooses its primary action.
export function converse(talk: Conversation, returnTo: HTMLElement) {
  const dialog = portraitDialog(talk)
  dialog.querySelector('h2')!.id = 'speaker'
  dialog.setAttribute('aria-labelledby', 'speaker')
  if (talk.required) {
    dialog.dataset.required = ''
    dialog.oncancel = event => event.preventDefault()
  }
  dialog.querySelector('.answers')!.innerHTML = '<button class="primary" autofocus></button><button></button>'
  for (const line of talk.terms) {
    const p = document.createElement('p')
    p.textContent = line
    dialog.querySelector('.conditions')!.append(p)
  }
  const [accept, later] = dialog.querySelectorAll('button')
  accept.textContent = talk.action
  if (talk.back) later.textContent = talk.back
  else later.remove()
  for (const key of ['extra','option'] as const) {
    const choice = talk[key]
    if (!choice) continue
    const option = document.createElement('button')
    option.textContent = choice.label
    option.onclick = () => { if (dialog.open) dialog.close(key) }
    accept.after(option)
  }
  accept.onclick = () => { if (dialog.open) dialog.close('confirm') }
  later.onclick = () => dialog.close()
  dialog.onclose = () => {
    dialog.remove()
    returnTo.focus({preventScroll:true})
    if (dialog.returnValue === 'confirm') talk.confirm()
    else if (dialog.returnValue === 'option' || dialog.returnValue === 'extra') talk[dialog.returnValue]?.choose()
    else talk.dismiss?.()
  }
  document.body.append(dialog)
  dialog.showModal()
  return dialog
}
