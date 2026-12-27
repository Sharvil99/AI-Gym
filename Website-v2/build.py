"""Keeps Website-v2/ self-contained: the folder opens and hosts on its own, with nothing outside it.

Website-v2/ is version 2 of the GymJody website (27 Dec 2026, the manager's brief): one page for gym owners plus the four
required pages (privacy-policy.html, terms.html, support.html, account-deletion.html). Website/ (version 1, four pages) stays as it is.

The pages are the source and are edited directly. This script copies in what they borrow from version 1:
  - app screens, assets/screens/s_<key>.webp (night) and s_<key>_l.webp (day), from Website/assets/screens/
  - the live app for the hero phones and coaching cards, assets/jody-live.html, from Website/assets/
    (built by Website/make-live-app.py from App/GymJody.html)

Run it after re-exporting screens or rebuilding the live app:
    python3 Website/make-live-app.py      # if the app changed
    python3 Website-v2/build.py
"""
import pathlib, re, shutil, sys

here = pathlib.Path(__file__).resolve().parent
site = here.parent / 'Website' / 'assets'
page = (here / 'index.html').read_text()

# screens the page names: <img data-k="13">, src="assets/screens/s_13.webp", and the walkthrough steps ['13', '…']
keys = set(re.findall(r'data-k="([\w]+)"', page)) | set(re.findall(r'assets/screens/s_([\w]+?)(?:_l)?\.webp', page)) \
     | set(re.findall(r"\['(\d+[a-z]?)', '", page))
(here / 'assets' / 'screens').mkdir(parents=True, exist_ok=True)
copied, missing = 0, []
for k in sorted(keys):
    for name in (f's_{k}.webp', f's_{k}_l.webp'):
        src = site / 'screens' / name
        if src.exists():
            shutil.copy2(src, here / 'assets' / 'screens' / name); copied += 1
        else:
            missing.append(name)
if missing:
    sys.exit('missing screens in Website/assets/screens: ' + ', '.join(missing))

shutil.copy2(site / 'jody-live.html', here / 'assets' / 'jody-live.html')
print(f'{copied} screens (night and day) and jody-live.html copied into Website-v2/assets')
