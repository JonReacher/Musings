const {execFileSync}=require('node:child_process')
for(const script of ['fp.test.cjs','training.test.cjs','atelier.test.cjs'])execFileSync(process.execPath,[script],{stdio:'inherit'})
