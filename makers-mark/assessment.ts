// Saved on the stock entry so identical designs have independent histories.
export function contacts(item) {
  return [1, 2, 3].includes(item?.trialHits) ? item.trialHits : 0
}

export function testLabel(item) {
  const n = contacts(item)
  return n === 3 ? '✓ Tested' : n ? 'Testing · ' + n + '/3' : 'Untested'
}
