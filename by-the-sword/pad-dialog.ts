// Keep native browser prompts for mouse, touch and keyboard. An in-page
// modal gives a controller the same choice without transferring input to chrome.
function sheet(title: string, contents: string) {
  const dialog = document.createElement('dialog')
  dialog.className = 'padSheet'
  dialog.setAttribute('aria-label', title)
  dialog.innerHTML = '<small></small>' + contents
  dialog.querySelector('small')!.textContent = title
  dialog.onclose = () => dialog.remove()
  document.body.append(dialog)
  return dialog
}

export function confirmAction(message: string, accept: () => void) {
  if (!document.body.classList.contains('usingPad')) {
    if (confirm(message)) accept()
    return
  }
  const dialog = sheet('Confirm action',
    '<p></p><div class="row"><button autofocus id="declineAction">Cancel</button><button id="confirmAction">Confirm</button></div>')
  dialog.querySelector('p')!.textContent = message
  dialog.querySelector<HTMLButtonElement>('#declineAction')!.onclick = () => dialog.close()
  dialog.querySelector<HTMLButtonElement>('#confirmAction')!.onclick = () => {
    if (!dialog.open) return
    dialog.close()
    accept()
  }
  dialog.showModal()
}

export function nameSave(accept: (value: string) => void) {
  if (document.body.classList.contains('usingPad')) return typeText(null, accept)
  const name = prompt('Save name')?.trim().slice(0, 48)
  if (name) accept(name)
}

export function typeText(initials: HTMLInputElement | null, accept: (value: string) => void, setName = false, heading?:string) {
  const limit = initials?.maxLength ?? (heading ? 31 : setName ? 32 : 48)
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' + (initials ? '' : '0123456789')
  const dialog = sheet(heading ?? (initials ? 'Initials' : setName ? 'Name this set' : 'Save name'), `
    <output></output>
    <div class="padKeys">${Array.from(characters, c => '<button data-letter>'+c+'</button>').join('')}</div>
    <div class="row">
      ${initials ? '' : '<button id="spaceKey">Space</button>'}
      <button id="eraseKey">Erase</button><button id="cancelKey">Cancel</button>
      <button id="doneKey">Done</button>
    </div>`)
  const done = dialog.querySelector<HTMLButtonElement>('#doneKey')!
  let value = initials?.value ?? ''
  function update(next: string) {
    value = next.slice(0, limit)
    dialog.querySelector('output')!.textContent = value + (value.length < limit ? '▏' : '')
    done.disabled = !initials && !value.trim()
  }
  for (const key of dialog.querySelectorAll<HTMLButtonElement>('[data-letter]')) {
    key.onclick = () => update(value + key.textContent)
  }
  const space = dialog.querySelector<HTMLButtonElement>('#spaceKey')
  if (space) space.onclick = () => update(value + ' ')
  dialog.querySelector<HTMLButtonElement>('#eraseKey')!.onclick = () => update(value.slice(0,-1))
  dialog.querySelector<HTMLButtonElement>('#cancelKey')!.onclick = () => dialog.close()
  done.onclick = () => {
    if (!dialog.open || done.disabled) return
    dialog.close()
    accept(value.trim())
  }
  update(value)
  dialog.showModal()
}
