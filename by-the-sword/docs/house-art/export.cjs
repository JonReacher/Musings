// Keep full source sheets out of the playable build. The five-pixel inset clears the joins.
const { execFileSync } = require('node:child_process')
const path = require('node:path')
for (const [sheet,names] of Object.entries({
  Works:['coppice','bloomery','hammer','yard'],
  House:['hall','shops','carriage','ledger'],
})) {
  names.forEach((name,i)=>{
    const crop='758x502+'+(5+768*(i%2))+'+'+(5+512*Math.floor(i/2))
    execFileSync('magick',[path.join(__dirname,sheet+'.png'),'-crop',crop,'+repage','-strip',
      '-quality','85','-define','webp:method=6',path.join(__dirname,'../../textures/estates',name+'.webp')])
  })
}
