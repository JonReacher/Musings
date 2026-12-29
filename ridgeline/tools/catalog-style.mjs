// Common typography and page grid for all four game reference sheets.
import {build} from 'esbuild'

const fonts=(await build({entryPoints:['src/fonts.css'],loader:{'.woff2':'dataurl'},bundle:true,write:false})).outputFiles[0].text
export const catalogStyle=fonts+`
*{box-sizing:border-box}
body{background:#0e1919;color:#f3f1e8;font:600 26px Condensed,sans-serif;margin:0}
main{width:2320px;padding:64px 76px 42px;background:radial-gradient(80% 35% at 15% 0%,#203533,transparent),#101b1b}
header,h2,footer{display:flex;align-items:center;gap:28px}
header{border-bottom:1px solid #5c716b;padding-bottom:40px}
.logo{width:123px;color:#ffab4f}
h1{font:400 78px/1 Anton;margin:0;text-transform:uppercase;letter-spacing:.012em}
header>div{margin-left:auto;text-align:right;text-transform:uppercase}
header strong{font-size:45px;letter-spacing:.04em}
header p{margin:6px 0 0;font:21px Mono;color:#bccdc8}
h2{margin:40px 0 14px;font:400 41px Anton;letter-spacing:.02em;text-transform:uppercase}
h2 i{font:24px Mono;color:#ffad54}
h2:after{content:"";flex:1;height:1px;background:#455d59;order:1}
h2 span{order:2;color:#9ec9b9;font:21px Mono}
section{display:grid;gap:12px}
article:before{position:absolute;inset:0;content:"";opacity:.08;
background:repeating-linear-gradient(to right,#bcd6ce 0 1px,transparent 1px 42px),repeating-linear-gradient(#bcd6ce 0 1px,transparent 1px 42px)}
footer{justify-content:space-between;color:#9db5ad;margin-top:32px;font:20px Mono;text-transform:uppercase}
footer b{color:#ffad54}
`
