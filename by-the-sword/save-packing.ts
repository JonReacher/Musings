import { unzlibSync, zlibSync } from 'fflate'

// Only the browser's local copy uses this representation. Portable saves
// remain UTF-8 JSON, including all of the named blade and customer records.
const prefix='BTS:z1:'
const maxLength=48*1024*1024
const encode=new TextEncoder(), decode=new TextDecoder('utf-8',{fatal:true})
export const packAt=1536*1024
function binary(data:Uint8Array) {
  let text=''
  for (let i=0;i<data.length;i+=16384)
    text+=String.fromCharCode(...data.subarray(i,i+16384))
  return text
}

export function packSave(json:string) {
  if (!json.length || json.length>maxLength) return json
  const raw=encode.encode(json)
  if (raw.length>maxLength) return json
  const out=zlibSync(raw,{level:1})
  const text=prefix+raw.length+':'+btoa(binary(out))
  return text.length<json.length ? text : json
}

export function unpackSave(value:string|null) {
  if (!value?.startsWith(prefix)) return value
  const cut=value.indexOf(':',prefix.length)
  const bytes=Number(value.slice(prefix.length,cut))
  if (cut<0 || !Number.isSafeInteger(bytes) || bytes<=0 || bytes>maxLength || value.length>maxLength)
    throw Error('Invalid save length')
  const encoded=atob(value.slice(cut+1)), input=new Uint8Array(encoded.length)
  for (let i=0;i<input.length;i++) input[i]=encoded.charCodeAt(i)
  if (input.length<6) throw Error('Missing save data')
  // fflate accepts a fixed output buffer and leaves validation of the
  // zlib checksum to the caller. Reject truncated or oversized payloads.
  const raw=unzlibSync(input,{out:new Uint8Array(bytes+1)})
  if (raw.length!==bytes) throw Error('Incomplete save data')
  let a=1,b=0
  for (let i=0;i<bytes;) {
    const end=Math.min(bytes,i+5552)
    for (;i<end;i++) {a+=raw[i];b+=a}
    a%=65521;b%=65521
  }
  if (b*65536+a!==new DataView(input.buffer).getUint32(input.length-4)) throw Error('Incomplete save data')
  return decode.decode(raw)
}
