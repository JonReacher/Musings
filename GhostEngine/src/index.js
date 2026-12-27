// Public entry point for games and tools. Importing it never probes a GPU,
// reads a game's settings or registers browser event listeners.
export {PRESETS,pixels,graphicsProfile,effectiveQuality,renderScale,FrameBudget} from './performance.js'
export {emulated,webglOptions} from './webgl.js'
export {GraphicsRecovery} from './recovery.js'
export {GpuTimer,summarizeMs} from './gpu-timing.js'
