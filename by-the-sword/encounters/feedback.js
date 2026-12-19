// The speaker may be a witness. Never put a promise in a dead man's mouth.
// A referral is an introduction. Standing alone earns praise without naming a new client.
export function wordOfMouth(standing, introduction, audience = 'the others') {
  if (introduction && standing > 0) return 'I’ll tell ' + audience + ' what fine work you do. ' + introduction
  if (introduction) return introduction
  return standing > 0 ? 'I’ll tell ' + audience + ' what fine work you do.' : ''
}

export function fightReply(line, reward, referredName, audience) {
  const introduction = referredName ? 'I’ll send ' + referredName + ' to your forge.' : ''
  const promise = wordOfMouth(reward, introduction, audience)
  return promise ? line + ' ' + promise : line
}
