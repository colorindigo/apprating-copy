// Chrome без окна для проверок копии. import {open} from './browser.mjs'
// const b = await open({w, h, dpr, port, url, mobile}); b.ev(js) · b.shot(файл.png|jpg) · b.mv(x,y) · b.click(x,y) · b.send(метод, параметры) · b.sleep(мс) · b.close()
// Профиль временный, при close() удаляется. Порт — любой свободный, не 4187.
import {spawn} from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
export async function open({w = 1920, h = 940, dpr = 1, port = 17200, url, mobile = false, args = []}) {
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'ar-prof-'));
  const p = spawn(CHROME, ['--headless=new', '--use-angle=metal', '--force-color-profile=srgb', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
    '--remote-debugging-port=' + port, '--user-data-dir=' + prof, ...args, 'about:blank'], {stdio: 'ignore'});
  const sleep = ms => new Promise(r => setTimeout(r, ms)); let T;
  for (let i = 0; i < 60 && !T; i++) { await sleep(150); try { T = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'); } catch {} }
  if (!T) { p.kill(); throw new Error('Chrome не ответил на порту ' + port); }
  const ws = new WebSocket(T.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const wait = {}, log = [];
  ws.onmessage = e => { const m = JSON.parse(e.data);
    if (m.method === 'Runtime.exceptionThrown') log.push('ошибка: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
    if (m.method === 'Network.responseReceived' && m.params.response.status >= 400) log.push(m.params.response.status + ' ' + m.params.response.url);
    if (wait[m.id]) { wait[m.id](m); delete wait[m.id]; } };
  const send = (method, params = {}) => new Promise((ok, no) => { wait[++id] = m => m.error ? no(new Error(method + ': ' + m.error.message)) : ok(m.result); ws.send(JSON.stringify({id, method, params})); });
  const ev = async x => { const r = await send('Runtime.evaluate', {expression: x, awaitPromise: true, returnByValue: true});
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  await send('Runtime.enable'); await send('Network.enable'); await send('Network.setCacheDisabled', {cacheDisabled: true}); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {width: w, height: h, deviceScaleFactor: dpr, mobile});
  if (mobile) { await send('Emulation.setTouchEmulationEnabled', {enabled: true, maxTouchPoints: 5}); }
  if (url) await send('Page.navigate', {url});
  const mouse = (type, x, y, more = {}) => send('Input.dispatchMouseEvent', {type, x, y, ...more});
  return {send, ev, sleep, log, mv: (x, y) => mouse('mouseMoved', x, y),
    click: async (x, y) => { await mouse('mouseMoved', x, y); await mouse('mousePressed', x, y, {button: 'left', clickCount: 1}); await mouse('mouseReleased', x, y, {button: 'left', clickCount: 1}); },
    shot: async (file, clip) => { const jpg = /\.jpe?g$/.test(file); const r = await send('Page.captureScreenshot', {format: jpg ? 'jpeg' : 'png', ...(jpg ? {quality: 88} : {}), ...(clip ? {clip: {scale: 1, ...clip}} : {})}); fs.writeFileSync(file, Buffer.from(r.data, 'base64')); },
    close: async () => { try { ws.close(); } catch {} p.kill(); await sleep(300); fs.rmSync(prof, {recursive: true, force: true, maxRetries: 8, retryDelay: 150}); }};
}
