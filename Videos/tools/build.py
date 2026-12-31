import json, sys, subprocess, os
src, out = sys.argv[1], sys.argv[2]
d = json.load(open(src + '/frames.json')); fr = sorted(d['frames'], key=lambda f: f['t']); marks = d['marks']
# frame timestamps come from Chrome's clock, marks from Node's: align on the start mark ≈ first frame
off = 0  # both are epoch seconds
fast = []; cur = None
for m in marks:
    if 'on' in m:
        if m['on']: cur = (m['t'] + off, m['k'])
        elif cur: fast.append((cur[0], m['t'] + off, cur[1])); cur = None
def k_at(t):
    for a, b, k in fast:
        if a <= t < b: return k
    return 1
lines = []
for i, f in enumerate(fr):
    nxt = fr[i + 1]['t'] if i + 1 < len(fr) else f['t'] + 2.5   # hold the last frame
    dur = max(0.001, (nxt - f['t']) / k_at(f['t']))
    lines.append(f"file '{os.path.abspath(f['f'])}'\nduration {dur:.4f}")
lines.append(f"file '{os.path.abspath(fr[-1]['f'])}'")
open(src + '/list.txt', 'w').write('\n'.join(lines) + '\n')
FF = '/private/tmp/claude-501/s/138822678531/scratchpad/vid-venv/lib/python3.9/site-packages/imageio_ffmpeg/binaries/ffmpeg-macos-aarch64-v7.1'
subprocess.run([FF, '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', src + '/list.txt',
  '-vf', 'fps=30,scale=in_range=pc:out_range=tv,fade=t=in:st=0:d=0.6,format=yuv420p', '-color_range', 'tv', '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-movflags', '+faststart', out], check=True)
print('fast', [(round(b - a, 1), k) for a, b, k in fast])
