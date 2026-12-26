import { buyerPortraits } from './roster'

// Only roster IDs with shipped art can become image paths, even for imported orders.
export function buyerPortrait(id:string) {
  return buyerPortraits.has(id) ? '<img alt="" data-buyer-portrait="'+id+'">' : ''
}

// These names come from the authored cast, never the buyer list or a saved display name.
export function supportingPortrait(id:'eadric'|'scout'|'clerk'|`rival-${string}`|`pupil-${string}`) {
  return /^[a-z]+(-[a-z]+)?$/.test(id) ? '<img alt="" data-buyer-portrait="'+id+'">' : ''
}

export function loadBuyerPortraits(root:HTMLElement) {
  for (const img of root.querySelectorAll<HTMLImageElement>('img[data-buyer-portrait]')) {
    img.onerror = () => img.remove()
    img.src = 'textures/portraits/'+img.dataset.buyerPortrait+'.webp'
  }
}
