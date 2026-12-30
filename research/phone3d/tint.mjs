import {open} from './cdp.mjs'; import fs from 'fs'; const b=await open({w:600,h:600,dpr:1,url:'http://localhost:4187/edits/phone3d/screens.js',port:15131}); await b.sleep(500);
const src=fs.readFileSync(new URL('matcap-gray.png',import.meta.url)).toString('base64');
const out=await b.ev(`(async()=>{const im=new Image();im.src='data:image/png;base64,${src}';await im.decode();const k=document.createElement('canvas');k.width=k.height=512;const x=k.getContext('2d');x.drawImage(im,0,0);const D=x.getImageData(0,0,512,512),d=D.data;
const lo=[13,9,58],hi=[${process.argv[2]}],A=17.5,B=250;let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647-.5;
for(let i=0;i<d.length;i+=4){const l=.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];const t=Math.max(0,Math.min(1,(l-A)/(B-A)));for(let c=0;c<3;c++)d[i+c]=Math.round(lo[c]+(hi[c]-lo[c])*t);}
x.putImageData(D,0,0);return k.toDataURL('image/png').split(',')[1]})()`); fs.writeFileSync(process.argv[3],Buffer.from(out,'base64')); await b.close();
