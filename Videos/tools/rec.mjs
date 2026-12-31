// Record a walkthrough of the GymJody prototype phone: stage it on a 1920×1080 canvas with captions,
// drive it with real mouse events (a touch dot shows each tap and drag), capture with Page.startScreencast.
// node rec.mjs <outdir>
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, mkdtempSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';

const OUT = resolve(process.argv[2]); mkdirSync(join(OUT, 'f'), { recursive: true });
const W = 1920, H = 1080, port = 9800 + Math.floor(Math.random() * 100);
const prof = mkdtempSync(join(process.env.TMPDIR || tmpdir(), 'rec-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`,
  '--no-first-run', '--hide-scrollbars', '--allow-file-access-from-files', `--window-size=${W},${H}`, 'about:blank'], { stdio: 'ignore' });
const bye = () => { try { chrome.kill('SIGKILL'); } catch (e) {} }; process.on('exit', bye);
setTimeout(() => { console.error('hard limit'); bye(); process.exit(2); }, 600000).unref();
const DRY = !!process.env.DRY; const sleep = ms => new Promise(r => setTimeout(r, DRY ? Math.min(ms, 120) : ms));
let ws, id = 0; const pend = new Map(); const frames = []; const marks = []; const errs = [];
const send = (m, p = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
async function connect(){ for (let i = 0; i < 150; i++){ try { const l = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); const p = l.find(t => t.type === 'page'); if (p) return p.webSocketDebuggerUrl; } catch (e) {} await sleep(200); } throw new Error('no chrome'); }
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(expr.slice(0, 80) + ' → ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text)); return r.result.value; };
const rect = async (sel) => { const v = await ev(`(()=>{const e=[...document.querySelectorAll(${JSON.stringify(sel)})].find(x=>x.offsetParent!==null||x.getClientRects().length); if(!e) return null; const b=e.getBoundingClientRect(); return {x:b.x,y:b.y,w:b.width,h:b.height}})()`); if (!v) throw new Error('missing ' + sel); return v; };
const mouse = (type, x, y, buttons = 1) => send('Input.dispatchMouseEvent', { type, x, y, button: type === 'mouseMoved' && !buttons ? 'none' : 'left', buttons, clickCount: 1 });
async function vis(sel){ const moved = await ev(`(()=>{const e=[...document.querySelectorAll(${JSON.stringify(sel)})].find(x=>x.getClientRects().length); if(!e) return false; const d=document.getElementById('protoDevice').getBoundingClientRect(), b=e.getBoundingClientRect();
  if (b.top >= d.top + 60 && b.bottom <= d.bottom - 40) return false; e.scrollIntoView({block:'center', behavior:'smooth'}); return true})()`); if (moved) await sleep(900); }
async function tapXY(x, y, after = 900){ await mouse('mouseMoved', x, y, 0); await mouse('mousePressed', x, y); await sleep(110); await mouse('mouseReleased', x, y, 0); await sleep(after); }
async function tap(sel, after = 900, fx = .5, fy = .5){ await vis(sel); const b = await rect(sel); await tapXY(b.x + b.w * fx, b.y + b.h * fy, after); }
async function drag(x1, y1, x2, y2, ms = 700, after = 500){ await mouse('mouseMoved', x1, y1, 0); await mouse('mousePressed', x1, y1); const n = Math.max(8, Math.round(ms / 16));
  for (let i = 1; i <= n; i++){ const t = i / n, e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; await mouse('mouseMoved', x1 + (x2 - x1) * e, y1 + (y2 - y1) * e); await sleep(ms / n); }
  await sleep(60); await mouse('mouseReleased', x2, y2, 0); await sleep(after); }
// a swipe the page can't take from a mouse (overflow scrollers): scroll it smoothly while the dot moves the other way
async function swipe(sel, axis, to, ms = 1100, after = 500){ await ev(`window.__swipe(${JSON.stringify(sel)}, '${axis}', ${JSON.stringify(to)}, ${ms})`); await sleep(ms + after); }
const cap = (n, after = 0) => ev(`window.__cap(${n})`).then(() => sleep(after));
const fast = (on, k = 3) => { marks.push({ t: Date.now() / 1000, on, k }); return ev(`window.__fast(${on ? k : 0})`); };
const P = (js) => ev(`(()=>{${js}})()`);

const STAGE = String.raw`
(() => {
  const css = document.createElement('style'); css.textContent = ${'`'}
  body *{visibility:hidden}
  .frame.is-proto,.frame.is-proto *,#vStage,#vStage *,#vDot{visibility:visible}
  #vStage{position:fixed;inset:0;z-index:2147483000;background:radial-gradient(1100px 700px at 50% 52%,#1b1d14 0%,#0c0c0d 62%,#080809 100%);font-family:'Plus Jakarta Sans',system-ui,sans-serif;color:#fff;pointer-events:none}
  .frame.is-proto{position:fixed!important;left:960px;top:540px;z-index:2147483001;margin:0!important;transform-origin:center}
  .frame.is-proto>.frame-label{display:none!important}
  #vCap{position:absolute;left:150px;top:50%;width:520px;transform:translateY(-50%)}
  #vCap .ey{font-size:15px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#D7F45B}
  #vCap .no{font-size:15px;font-weight:600;color:rgba(255,255,255,.45);margin-top:26px}
  #vCap .ti{font-size:52px;line-height:60px;font-weight:700;letter-spacing:-.015em;margin-top:8px}
  #vCap .li{font-size:23px;line-height:34px;color:rgba(255,255,255,.66);margin-top:16px;font-weight:500}
  #vCap .in{transition:opacity .35s ease,transform .45s cubic-bezier(.2,.8,.2,1)}
  #vCap.sw .in{opacity:0;transform:translateY(14px)}
  #vList{position:absolute;right:150px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:6px;width:330px}
  #vList div{display:flex;align-items:center;gap:14px;font-size:18px;font-weight:500;color:rgba(255,255,255,.32);padding:7px 0;transition:color .3s}
  #vList div i{font-style:normal;width:28px;font-size:14px;font-weight:600;color:rgba(255,255,255,.25);transition:color .3s}
  #vList div.on{color:#fff;font-weight:600}#vList div.on i{color:#D7F45B}
  #vList div.dn{color:rgba(255,255,255,.55)}
  #vList div b{flex:none;width:8px;height:8px;border-radius:50%;background:transparent;margin-left:auto}
  #vList div.on b{background:#D7F45B;box-shadow:0 0 12px #D7F45B}
  #vLogo{position:absolute;left:150px;bottom:64px;font-size:22px;font-weight:700;letter-spacing:-.01em}
  #vLogo span{color:#D7F45B}
  #vFast{position:absolute;left:50%;top:34px;transform:translateX(-50%);padding:8px 16px;border-radius:999px;background:rgba(255,255,255,.1);font-size:15px;font-weight:600;opacity:0;transition:opacity .25s}
  #vFast.on{opacity:1}
  #vDot{position:fixed;z-index:2147483600;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:rgba(255,255,255,.28);border:2px solid rgba(255,255,255,.9);box-shadow:0 0 0 6px rgba(255,255,255,.08);pointer-events:none;opacity:0;transform:scale(.6);transition:opacity .18s,transform .18s}
  #vDot.on{opacity:1;transform:scale(1)}
  ${'`'}; document.head.appendChild(css);
  document.querySelectorAll('#canvas .frame:not(.is-proto)').forEach(f => f.remove());
  const st = document.createElement('div'); st.id = 'vStage';
  st.innerHTML = '<div id="vCap"><div class="in"><div class="ey">GymJody · member app</div><div class="no"></div><div class="ti"></div><div class="li"></div></div></div><div id="vList"></div><div id="vLogo">gym<span>jody</span></div><div id="vFast"></div>';
  document.body.appendChild(st);
  const dot = document.createElement('div'); dot.id = 'vDot'; document.body.appendChild(dot);
  const fr = document.querySelector('.frame.is-proto'), dev = document.getElementById('protoDevice');
  const b = dev.getBoundingClientRect(), k = 1000 / b.height;
  fr.style.width = b.width + 'px'; fr.style.height = b.height + 'px';
  fr.style.transform = 'translate(-50%,-50%) scale(' + k + ')';
  const CH = window.__CH;
  document.getElementById('vList').innerHTML = CH.map((c, i) => '<div><i>' + String(i + 1).padStart(2, '0') + '</i>' + c[0] + '<b></b></div>').join('');
  window.__cap = (n) => { const c = document.getElementById('vCap'); c.classList.add('sw');
    setTimeout(() => { const x = CH[n]; c.querySelector('.no').textContent = String(n + 1).padStart(2, '0') + ' / ' + CH.length; c.querySelector('.ti').textContent = x[0]; c.querySelector('.li').textContent = x[1]; c.classList.remove('sw'); }, 260);
    [...document.querySelectorAll('#vList div')].forEach((d, i) => { d.className = i === n ? 'on' : i < n ? 'dn' : ''; }); };
  window.__fast = (k) => { const f = document.getElementById('vFast'); f.textContent = '▶▶  ' + k + '× speed'; f.classList.toggle('on', !!k); };
  let down = false;
  addEventListener('mousedown', e => { down = true; dot.style.left = e.clientX + 'px'; dot.style.top = e.clientY + 'px'; dot.classList.add('on'); }, true);
  addEventListener('mousemove', e => { if (!down) return; dot.style.left = e.clientX + 'px'; dot.style.top = e.clientY + 'px'; }, true);
  addEventListener('mouseup', () => { down = false; setTimeout(() => { if (!down) dot.classList.remove('on'); }, 140); }, true);
  // swipe: the finger moves against the scroll, the content follows
  window.__swipe = (sel, axis, to, ms) => { const el = [...document.querySelectorAll(sel)].find(x => x.getClientRects().length); if (!el) throw new Error('swipe missing ' + sel);
    const r = el.getBoundingClientRect(), key = axis === 'x' ? 'scrollLeft' : 'scrollTop', max = axis === 'x' ? el.scrollWidth - el.clientWidth : el.scrollHeight - el.clientHeight;
    const from = el[key], target = Math.max(0, Math.min(max, to === 'max' ? max : to === 'mid' ? max / 2 : +to)), d = target - from, sc = r.width / el.offsetWidth;
    const cx = r.left + r.width / 2, cy = r.top + r.height * .55, span = Math.max(-r[axis === 'x' ? 'width' : 'height'] * .38, Math.min(r[axis === 'x' ? 'width' : 'height'] * .38, d * sc));
    const sx = axis === 'x' ? cx + span / 2 : cx, sy = axis === 'x' ? cy : cy + span / 2;
    dot.style.left = sx + 'px'; dot.style.top = sy + 'px'; dot.classList.add('on');
    el.dispatchEvent(new Event('pointerdown')); const t0 = performance.now(); el.style.scrollSnapType = 'none'; el.style.scrollBehavior = 'auto';
    return new Promise(res => { const step = (t) => { const p = Math.min(1, (t - t0) / ms), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      el[key] = from + d * e; dot.style.left = (axis === 'x' ? sx - span * e : sx) + 'px'; dot.style.top = (axis === 'x' ? sy : sy - span * e) + 'px';
      if (p < 1) requestAnimationFrame(step); else { el.style.scrollSnapType = ''; el.style.scrollBehavior = ''; el.dispatchEvent(new Event('scroll')); setTimeout(() => dot.classList.remove('on'), 120); res(true); } };
      requestAnimationFrame(step); }); };
  return { k, w: b.width, h: b.height };
})()`;

const CH = [
  ['Home', 'Today’s stations light up on the gym map. The body shows the muscles worked this week.'],
  ['Arrive at the gym', 'The app knows you’re at Iron Temple and shows you on the map.'],
  ['Before you start', 'How long you have, then five bars set by feel. Jod.ai adjusts today’s plan.'],
  ['Change an exercise', 'Add a set, change reps or weight. Nothing to type.'],
  ['Swap or remove', 'Remove your only chest exercise and it warns you, with every alternative.'],
  ['Add an exercise', 'Search everything the gym offers.'],
  ['Cardio timer', 'Full screen, with restart, pause and done.'],
  ['Find the machine', 'The machine lit on the gym map. Open it full screen to look around.'],
  ['Watch the demo', 'The exercise video full screen, with the steps and safety tips.'],
  ['Record a set', 'The camera checks your angle, counts your reps and checks your form.'],
  ['One tap a set', 'Or just tap Set done. The pencil changes today’s sets.'],
  ['Couldn’t complete', 'Pick the reps you did. Jod.ai adjusts the next sets.'],
  ['Edit exercises', 'Mid-workout: reorder, add or remove, then mark the rest done.'],
  ['How was your workout?', 'One score, then optional: how tired, where you felt it.'],
  ['Workout complete', 'A sticker with today’s numbers, and the streak to share.'],
  ['Back home', 'The body now shows today’s workout.'],
];
const D = '#protoDevice ';
const scr = D + '.screen .scroll';
const top = () => P(`const s=document.querySelector('${scr}'); if(s) s.scrollTop=0;`);
async function type(sel, txt){ await tap(sel, 400); for (const ch of txt){ await send('Input.insertText', { text: ch }); await sleep(160); } await sleep(900); }
async function bar(sel, v, ms = 650, after = 380){ const b = await rect(sel); const y = b.y + b.h / 2, x0 = b.x + b.w * .5, x1 = b.x + 15 + (b.w - 30) * v / 100; await drag(x0, y, x1, y, ms, after); }
const until = async (js, n = 60) => { for (let i = 0; i < n; i++){ if (await ev(js)) return; await sleep(400); } throw new Error('timeout ' + js); };

try {
  ws = new WebSocket(await connect()); await new Promise(r => ws.onopen = r);
  ws.onmessage = m => { const d = JSON.parse(m.data);
    if (d.id && pend.has(d.id)){ const p = pend.get(d.id); pend.delete(d.id); d.error ? p.rej(new Error(JSON.stringify(d.error))) : p.res(d.result); }
    if (d.method === 'Page.screencastFrame'){ const n = frames.length; const f = join(OUT, 'f', String(n).padStart(6, '0') + '.jpg');
      writeFileSync(f, Buffer.from(d.params.data, 'base64')); frames.push({ f, t: d.params.metadata.timestamp }); send('Page.screencastFrameAck', { sessionId: d.params.sessionId }); }
    if (d.method === 'Runtime.exceptionThrown') errs.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text); };
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: 'file:///Users/devpixel/Desktop/Gymtrainer/App/GymJody.html' });
  await new Promise(r => setTimeout(r, 5000));
  await ev(`window.__CH = ${JSON.stringify(CH)}`);
  await P(`Object.assign(P, freshState(), { tab:'hub', route:'home', loc:'in' }); renderProto();`); await top();
  console.log('stage', JSON.stringify(await ev(STAGE)));
  await new Promise(r => setTimeout(r, 2500));                 // the 3D body builds
  if (!DRY) await send('Page.startScreencast', { format: 'jpeg', quality: 88, maxWidth: W, maxHeight: H, everyNthFrame: 1 });
  const T0 = Date.now() / 1000; marks.push({ t: T0, start: true });
  const step = (n) => { console.log('ch', n + 1, CH[n][0]); return cap(n); };

  // 1 · Home
  await step(0); await sleep(6200);                           // stations cycle on the map
  await swipe(scr, 'y', 'max', 1500, 1400);
  { const b = await rect(D + '.hm-mus canvas'); const cx = b.x + b.w / 2, cy = b.y + b.h * .45; await drag(cx - 70, cy, cx + 90, cy, 1300, 1500); }
  await tap(D + '[data-act="musWk"][data-arg="-1"]', 2200);
  await tap(D + '[data-act="musWk"][data-arg="1"]', 1400);
  await swipe(scr, 'y', 0, 1200, 800);

  // 2 · Arrive
  await step(1); await P(`P.sheet = 'atgym'; renderProto();`); await sleep(4200);
  await tap(D + '.sheet [data-act="start"]', 1600);

  // 3 · Before you start
  await step(2); await sleep(1000);
  await tap(D + '.rdy [data-act="sess"][data-arg="-1"]', 1100);
  await tap(D + '.rdy [data-act="sess"][data-arg="-1"]', 1700);
  await tap(D + '.rdy [data-act="sess"][data-arg="1"]', 900);
  await tap(D + '.rdy [data-act="sess"][data-arg="1"]', 1100);
  for (const [k, v] of [['feel', 82], ['sleep', 68], ['energy', 76], ['sore', 62], ['stress', 80]]) await bar(`${D}.rdy-in[data-rdy="${k}"]`, v);
  await sleep(400);
  await swipe(scr, 'y', 'max', 1200, 900);
  await tap(D + '[data-act="rdySick"][data-arg="yes"]', 1800);
  await swipe(scr, 'y', 'max', 800, 600);
  await tap(D + '[data-act="rdySick"][data-arg="no"]', 1200);
  await swipe(scr, 'y', 'max', 800, 1200);
  await tap(D + '.cta[data-act="rdyNext"]', 1800);

  // 4 · Change an exercise (the workout page)
  await step(3); await sleep(1600);
  await swipe(scr, 'y', 560, 1400, 1200);
  await tap(D + '.ro-ed[data-arg="1"]', 1800);
  await tap(D + '.sheet [data-act="edStep"][data-arg="2,w,1"]', 900);
  await tap(D + '.sheet [data-act="edAdd"]', 1400);
  await tap(D + '.sheet [data-act="edSave"]', 1800);

  // 5 · Swap or remove
  await step(4); await sleep(900);
  await tap(D + '.ro-ed[data-arg="2"]', 1500);
  await tap(D + '.sheet [data-act="exRm"]', 3200);
  await tap(D + '.sheet [data-act="swapTo"]', 2000);

  // 6 · Add an exercise
  await step(5); await sleep(600);
  await swipe(scr, 'y', 'max', 1100, 900);
  await tap(D + '[data-act="exAdd"]', 1800);
  await type(D + '.sheet [data-axq]', 'curl');
  await tap(D + '.sheet [data-act="axPick"][data-arg^="Dumbbell Curl|"]', 1800);
  await swipe(scr, 'y', 0, 1300, 1800);                         // "Changed by you" on top
  await tap(D + '.cta[data-act="begin"]', 1800);

  // 7 · Cardio
  await step(6); await sleep(1500);
  await tap(D + '[data-act="cardioStart"]', 3200);
  await tap(D + '.cf-b.main', 1500);
  await tap(D + '.cf-b.main', 1800);
  await tap(D + '.cf-b[data-act="cardioDone"]', 2000);

  // 8 · Find the machine (Leg Press)
  await step(7); await sleep(1600);
  await tap(D + '[data-act="mapFull"]', 1600);
  await swipe(D + '.mf-pan', 'x', 'max', 1500, 700);
  await swipe(D + '.mf-pan', 'x', 0, 1900, 700);
  await swipe(D + '.mf-pan', 'x', 'mid', 1300, 900);
  await tap(D + '.mapfull [data-act="closeSheet"]', 1200);

  // 9 · Demo
  await step(8); await sleep(500);
  await tap(D + '[data-act="stgView"][data-arg="demo"]', 2600);
  await tap(D + '[data-act="demoFull"]', 2600);
  await tap(D + '.demofull [data-act="demoTips"]', 3400);
  await tap(D + '.df-tips [data-act="demoTips"]', 2000);
  await tap(D + '.demofull [data-act="closeSheet"]', 1300);

  // 10 · Record a set
  await step(9); await sleep(900);
  await tap(D + '.logbar .rec', 3200);
  await tap(D + '[data-act="recTips"]', 3200);
  await tap(D + '.rec-tips [data-act="recTips"]', 1200);
  await tap(D + '[data-act="recGo"]', 3000);
  await fast(true, 3);
  if (DRY) await P(`P.rec && (P.rec.ph = 'done'); renderProto();`);
  await until(`P.rec && P.rec.ph === 'done'`, 80);
  await fast(false); await sleep(3000);
  await tap(D + '[data-act="recSave"]', 2200);

  // 11 · One tap a set, and Edit sets
  await step(10); await sleep(1200);
  await tap(D + '.logbar [data-act="setDone"]', 1800);
  await tap(D + '.cset [data-act="editSets"]', 1800);
  await tap(D + '.sheet [data-act="edStep"][data-arg="3,r,-1"]', 900);
  await tap(D + '.sheet [data-act="edStep"][data-arg="3,r,-1"]', 1200);
  await tap(D + '.sheet [data-act="edSave"]', 1800);

  // 12 · Couldn't complete
  await step(11); await sleep(1000);
  await tap(D + '.logbar [data-act="shortOpen"]', 1500);
  { const b = await rect(D + '[data-repruler]'); const y = b.y + b.h / 2, cx = b.x + b.w / 2; await drag(cx, y, cx + 150, y, 900, 700); }
  await sleep(600);
  await tap(D + '[data-act="shortSave"]', 3000);

  // 13 · Edit exercises mid-workout, then Mark all done
  await step(12); await sleep(800);
  await tap(D + '.act-head [data-act="menu"]', 1700);
  await tap(D + '.sheet [data-act="ordEdit"]', 1800);
  await swipe(scr, 'y', 380, 1100, 900);
  { const g = await rect(D + '[data-ordgrip="5"]'), h = await rect(D + '[data-ordgrip="3"]'); const x = g.x + g.w / 2; await drag(x, g.y + g.h / 2, x, h.y + h.h / 2 - 6, 1300, 1400); }
  await tap(D + '[data-act="ordSave"]', 1600);
  await P(`P.elapsed = 2460;`);                                  // a real session's length, not this recording's
  await tap(D + '[data-act="wkMenu"]', 1500);
  await tap(D + '.sheet [data-act="allDoneAsk"]', 1600);
  await tap(D + '.sheet [data-act="allDone"][data-arg="plan"]', 2400);

  // 14 · How was your workout?
  await step(13); await sleep(1200);
  await swipe(D + '.fl-track', 'x', 0, 1000, 1300);           // Too easy
  await swipe(D + '.fl-track', 'x', 'max', 1400, 1800);       // Hard
  if (await ev(`P.wkFeel`) !== 'hard'){ await tap(D + '.fl-it[data-arg="hard"]', 1500); }
  await swipe(scr, 'y', 330, 1100, 800);
  await bar(D + 'input[data-pw="tired"]', 30, 800, 700);
  await tap(D + '[data-act="pwMus"][data-arg="quads"]', 700);
  await tap(D + '[data-act="pwMus"][data-arg="chest"]', 900);
  await swipe(scr, 'y', 'max', 1100, 700);
  await tap(D + '[data-act="pwEx"][data-arg="1"]', 1300);
  await tap(D + '[data-act="feelSave"]', 400);

  // 15 · Stickers
  await step(14); await sleep(3600);
  await tap(D + '[data-act="aftNext"]', 3800);                   // the streak's entrance
  await tap(D + '[data-act="sheetOpen"][data-arg="share"]', 2200);
  await tap(D + '.shr button', 2800);
  await tap(D + '[data-act="aftNext"]', 1500);

  // 16 · Back home
  await step(15); await sleep(800);
  await tap(D + '[data-act="tab"][data-arg="hub"]', 2500);
  await swipe(scr, 'y', 'max', 1500, 1200);
  { const b = await rect(D + '.hm-mus canvas'); const cx = b.x + b.w / 2, cy = b.y + b.h * .45; await drag(cx + 60, cy, cx - 90, cy, 1300, 3000); }

  marks.push({ t: Date.now() / 1000, end: true });
  if (!DRY){ await send('Page.stopScreencast'); await sleep(500); }
  writeFileSync(join(OUT, 'frames.json'), JSON.stringify({ frames, marks }));
  console.log('frames', frames.length, 'secs', (marks.at(-1).t - T0).toFixed(1), 'errs', JSON.stringify(errs), 'state', await ev(`JSON.stringify({route:P.route,tab:P.tab,pw:P.pw,feel:P.wkFeel,added:(P.added||[]).map(e=>e.name),order:P.order})`));
} catch (e) { console.error('FAIL', e.message); writeFileSync(join(OUT, 'frames.json'), JSON.stringify({ frames, marks })); console.log('errs', JSON.stringify(errs)); try { console.log('at', await ev(`JSON.stringify({route:P.route,sheet:P.sheet,aft:P.aft,ex:P.ex,running:P.running,begin:(()=>{const e=document.querySelector('#protoDevice .cta[data-act=begin]'); if(!e) return 'none'; const b=e.getBoundingClientRect(); const h=document.elementFromPoint(b.x+b.width/2,b.y+b.height/2); return [b.x,b.y,b.width,b.height, h&&h.className, e.disabled, e.outerHTML.slice(0,120)]})()})`)); } catch (x) {} }
bye(); process.exit(0);
