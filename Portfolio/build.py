"""Keeps Portfolio/ self-contained: Portfolio/index.html plus Portfolio/assets/ open anywhere, with nothing outside the folder.

Portfolio/index.html is the source and opens straight from disk. It uses:
  - app screens in Portfolio/assets/screens/ as s_<key>.webp (night) and s_<key>_l.webp (day). Screens the website also uses
    are copied here from Website/assets/screens/. The case study's own screens (44d, 49, 10c, 42, 42g, and the "before"
    screens s_old*.webp rendered from older versions of App/Gym Jody.html in git) live only here.
  - the live app, assets/jody-live.html, copied from Website/assets/ (built by Website/make-live-app.py from App/Gym Jody.html).
  - assets/admin(_l).webp, assets/site(_l).webp and assets/brand/ (the wordmark from assets/, the app icon).

Run it after changing the app, the website screens or the page:
    python3 Portfolio/build.py
"""
import pathlib, re, shutil, sys

here = pathlib.Path(__file__).resolve().parent
repo = here.parent
page = (here / 'index.html').read_text()

# 1. screens shared with the website: copy the night and day versions of every key the page uses
keys = set(re.findall(r'data-k="([\w]+)"', page)) | set(re.findall(r'assets/screens/s_([\w]+?)(?:_l)?\.webp', page))
site = repo / 'Website' / 'assets' / 'screens'
copied, missing = 0, []
for k in sorted(keys):
    for name in (f's_{k}.webp', f's_{k}_l.webp'):
        src, dst = site / name, here / 'assets' / 'screens' / name
        if src.exists():
            shutil.copy2(src, dst); copied += 1
        elif not dst.exists():
            missing.append(name)
if missing:
    sys.exit('missing screens: ' + ', '.join(missing))

# 2. the live app
shutil.copy2(repo / 'Website' / 'assets' / 'jody-live.html', here / 'assets' / 'jody-live.html')
print(f'{copied} website screens copied, jody-live.html copied')
