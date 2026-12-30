// Пересчитать site/edits/_where.json («где встречается» для EDITS.md): node tools/where.mjs [порт]   (сервер копии на 4187 должен работать)
import {open} from './browser.mjs'; import fs from 'node:fs'; import {fileURLToPath} from 'node:url';
const out = fileURLToPath(new URL('../site/edits/_where.json', import.meta.url));
const b = await open({w: 1440, h: 900, port: +process.argv[2] || 17201, url: 'http://localhost:4187/'}); await b.sleep(2500);
const r = await b.ev(`(async()=>{const v=await eval(await (await fetch('/edits/_where.js?w='+Date.now())).text());return typeof v==='string'?v:JSON.stringify(v)})()`);
const j = JSON.parse(r); if (!j._hash || Object.keys(j).length < 20) throw new Error('пустой счёт'); fs.writeFileSync(out, r); console.log('правок', Object.keys(j._hash).length, '→', out); await b.close();
