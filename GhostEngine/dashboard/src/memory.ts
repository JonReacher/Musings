// The same rasterizer runs in Wasm and, on restricted browsers, JavaScript.
// Addresses use 32-bit words in both environments.
export function read(i:i32):f32 { return load<f32>(i << 2) }
export function color(i:i32):u32 { return load<u32>(i << 2) }
export function write(i:i32, v:f32):void { store<f32>(i << 2,v) }
export function paint(i:i32, v:u32):void { store<u32>(i << 2,v) }
export function min(a:f32,b:f32):f32 {return Mathf.min(a,b)}
export function max(a:f32,b:f32):f32 {return Mathf.max(a,b)}
export function abs(a:f32):f32 {return Mathf.abs(a)}
export function pixel(v:f32):i32 {return Mathf.ceil(v - .5) as i32}
