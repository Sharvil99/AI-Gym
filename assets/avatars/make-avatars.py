import os, html
ROOT=__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'../..'))
INK='#121212'
def svg(bg, body, title):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="{title}"><rect width="64" height="64" fill="{bg}"/>{body}</svg>'
face = lambda c, y: f'<circle cx="26.5" cy="{y}" r="3" fill="{c}"/><circle cx="37.5" cy="{y}" r="3" fill="{c}"/><path d="M26.5 {y+6} q5.5 4.5 11 0" fill="none" stroke="{c}" stroke-width="2.8" stroke-linecap="round"/>'
KB = f'<path d="M22.5 33V24.5a9.5 9.5 0 0 1 19 0V33" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="38" r="15" fill="{INK}"/>'
AV = [
 ('kettlebell','Kettlebell','Objects','#D7F45B', KB),
 ('dumbbell','Dumbbell','Objects','#5AB0F0', f'<g transform="rotate(-30 32 32)" fill="{INK}"><rect x="18" y="29.5" width="28" height="5" rx="2.5"/><rect x="16" y="19" width="7.5" height="26" rx="3"/><rect x="40.5" y="19" width="7.5" height="26" rx="3"/><rect x="10.5" y="23.5" width="5.5" height="17" rx="2.5"/><rect x="48" y="23.5" width="5.5" height="17" rx="2.5"/></g>'),
 ('kettlebell-face','Kettlebell with a face','Objects with faces','#FF6B35', KB + face('#FF6B35', 36)),
 ('stopwatch-face','Stopwatch with a face','Objects with faces','#3DDC84', f'<rect x="28.5" y="12" width="7" height="5" rx="2" fill="{INK}"/><rect x="30.5" y="15" width="3" height="6" fill="{INK}"/><rect x="42" y="17" width="6" height="4.5" rx="2" fill="{INK}" transform="rotate(45 45 19.25)"/><circle cx="32" cy="36" r="15.5" fill="{INK}"/>' + face('#3DDC84', 34)),
]
files={}
for k,t,g,bg,body in AV:
    s=svg(bg,body,t); files[k]=s
    open(f'{ROOT}/assets/avatars/avatar-{k}.svg','w').write(s+'\n')

def av(k, px): return f'<span class="av" style="width:{px}px;height:{px}px">{files[k]}</span>'
cards=''.join(f'<figure class="big"><div class="tile">{av(k,96)}</div><figcaption><b>{t}</b><span>{g}</span><code>avatar-{k}.svg</code></figcaption></figure>' for k,t,g,_,_ in AV)
def sizes(): return ''.join(f'<div class="srow">{"".join(av(k,p) for k,*_ in AV)}<span class="px">{p}px</span></div>' for p in (24,32,40,64))
names=[('Arjun Reddy','Full Body A · today','kettlebell'),('Karthik Rao','First plan · to review','dumbbell'),('Sneha Pillai','Check-in · Sun 22','kettlebell-face'),('Farah Khan','Last visit Tue 17','stopwatch-face')]
def rows(): return ''.join(f'<div class="mrow">{av(k,40)}<div><b>{n}</b><span>{s}</span></div></div>' for n,s,k in names)
def chat(): return f'''<div class="chat"><div class="msg">{av('kettlebell',32)}<p>Is leg press okay with my knee?</p></div><div class="msg me"><p>Yes, keep it light today. I'll check your form.</p></div><div class="msg">{av('kettlebell',32)}<p>Thanks, on it now</p></div></div>'''
def theme(cls,label): return f'<section class="th {cls}"><h3>{label}</h3><div class="cols"><div><h4>Sizes</h4>{sizes()}</div><div><h4>Member list</h4><div class="card">{rows()}</div></div><div><h4>Chat</h4><div class="card">{chat()}</div></div></div></section>'
page=f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GymJody · Member avatars, first look</title>
<style>
*{{box-sizing:border-box;margin:0}}body{{font:15px/1.45 Inter,-apple-system,system-ui,sans-serif;background:#EEF0F3;color:#111113;padding:48px 40px 80px}}
header{{max-width:1180px;margin:0 auto 32px}}h1{{font-size:30px;line-height:36px;font-weight:800;letter-spacing:-.025em}}header p{{color:#5E5E66;margin-top:6px}}
h2{{font-size:19px;font-weight:700;max-width:1180px;margin:40px auto 16px}}
.grid{{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:16px}}
.big{{background:#fff;border-radius:20px;padding:24px;display:flex;flex-direction:column;align-items:center;gap:16px}}.big figcaption{{text-align:center;display:flex;flex-direction:column;gap:2px}}.big span{{color:#5E5E66;font-size:13px}}.big code{{font-size:12px;color:#76767E}}
.av{{display:inline-block;border-radius:50%;overflow:hidden;flex:none}}.av svg{{width:100%;height:100%;display:block}}
.th{{max-width:1180px;margin:0 auto 16px;border-radius:24px;padding:28px}}.th h3{{font-size:17px;font-weight:600;margin-bottom:16px}}.th h4{{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;margin-bottom:12px;color:var(--t2)}}
.dark{{background:#121212;color:#fff;--card:#1E1E1E;--t2:#B4B4B4;--me:#D7F45B;--meink:#121212;--bub:#2C2C2C}}.light{{background:#F5F5F7;color:#111113;--card:#fff;--t2:#5E5E66;--me:#FF6B35;--meink:#fff;--bub:#EEEEF1}}
.cols{{display:grid;grid-template-columns:auto 1fr 1fr;gap:28px;align-items:start}}
.srow{{display:flex;align-items:center;gap:12px;height:72px}}.px{{font-size:12px;color:var(--t2);margin-left:4px}}
.card{{background:var(--card);border-radius:16px;padding:8px 16px}}.mrow{{display:flex;gap:12px;align-items:center;padding:10px 0}}.mrow+.mrow{{border-top:1px solid rgba(128,128,128,.18)}}.mrow b{{display:block;font-weight:600;font-size:16px}}.mrow span{{font-size:13px;color:var(--t2)}}
.chat{{display:flex;flex-direction:column;gap:10px;padding:10px 0}}.msg{{display:flex;gap:8px;align-items:flex-end}}.msg p{{background:var(--bub);padding:9px 13px;border-radius:16px 16px 16px 4px;max-width:78%}}.msg.me{{justify-content:flex-end}}.msg.me p{{background:var(--me);color:var(--meink);border-radius:16px 16px 4px 16px}}
</style></head><body>
<header><h1>Member avatars · first look</h1><p>GYM-356 · 4 of a planned 12–16 · two directions: objects, and objects with faces</p></header>
<div class="grid">{cards}</div>
<h2>On dark and light</h2>{theme('dark','Dark')}{theme('light','Light')}
</body></html>'''
open(f'{ROOT}/App/Avatars.html','w').write(page)
print('ok')
