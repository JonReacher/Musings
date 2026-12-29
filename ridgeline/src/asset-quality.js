// A local presentation preference. It never belongs to a mission, the
// simulation's random stream or a co-op message.
export const ASSET_QUALITY={basic:'Basic',high:'High'}
export const defaultAssets='high'
export const assetQuality=value=>typeof value==='string'&&Object.hasOwn(ASSET_QUALITY,value)?value:defaultAssets
