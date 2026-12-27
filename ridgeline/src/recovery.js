import {GraphicsRecovery} from 'ghostengine'

export const graphicsRecovery=new GraphicsRecovery('ridgeline.webgl-recovery')
globalThis.addEventListener?.('pagehide',()=>graphicsRecovery.end())
