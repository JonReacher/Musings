import './conversation.css'

export function patronPortrait(index: number) {
  if (index === 1) return 'mara'
  if (index === 2) return 'iven'
}

type Conversation = {
  speaker: string
  portrait: 'iven' | 'nell' | 'mara' | 'master'
  place: string
  heading: string
  message: string
  terms: string[]
  action: string
  back: string
  confirm: () => void
  dismiss?: () => void
}

// The caller owns the offer or visit. Closing a portrait never chooses its primary action.
export function converse(talk: Conversation, returnTo: HTMLElement) {
  const dialog = document.createElement('dialog')
  dialog.className = 'conversation'
  dialog.setAttribute('aria-labelledby', 'speaker')
  dialog.innerHTML = `<div class="likeness"><img alt=""></div>
    <div class="speech">
      <div class="account"><small></small><h2 id="speaker"></h2><blockquote></blockquote>
        <h3></h3><div class="conditions"></div>
      </div>
      <div class="answers"><button class="primary" autofocus></button><button></button></div>
    </div>`
  const img = dialog.querySelector('img')!
  img.onerror = () => dialog.classList.add('textOnly')
  img.src = 'textures/portraits/' + talk.portrait + '.webp'
  dialog.querySelector('small')!.textContent = talk.place
  dialog.querySelector('h2')!.textContent = talk.speaker
  dialog.querySelector('blockquote')!.textContent = '“' + talk.message + '”'
  dialog.querySelector('h3')!.textContent = talk.heading
  for (const line of talk.terms) {
    const p = document.createElement('p')
    p.textContent = line
    dialog.querySelector('.conditions')!.append(p)
  }
  const [accept, later] = dialog.querySelectorAll('button')
  accept.textContent = talk.action
  later.textContent = talk.back
  accept.onclick = () => { if (dialog.open) dialog.close('confirm') }
  later.onclick = () => dialog.close()
  dialog.onclose = () => {
    dialog.remove()
    returnTo.focus({preventScroll:true})
    if (dialog.returnValue === 'confirm') talk.confirm()
    else talk.dismiss?.()
  }
  document.body.append(dialog)
  dialog.showModal()
}
