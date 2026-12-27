# Google Play assets · GymJody

Made on 16 Dec 2026 from the logo the product designer supplied that day (`source/gym-jody-logo-neon.png`: the slanted G and J with plates, in a lime neon tile), labelled "the logo for now". Rebuild these when the logo is final.

## What to upload to the Play Console (Store listing → Graphics)

| File | Play field | Size and format |
|---|---|---|
| `play-store-icon-512.png` | App icon | 512 × 512, 32-bit PNG. Full square: Play rounds the corners itself, so the icon has no corners or shadow of its own |
| `feature-graphic-1024x500.png` | Feature graphic | 1024 × 500, 24-bit PNG, no transparency |
| `screenshots/01-home.png` … `08-trainer.png` | Phone screenshots (2 to 8) | 1080 × 1920 (9:16), 24-bit PNG. At least four at 1080 px are needed to be eligible for Play's recommendations |

**Screenshots, in upload order.** Each one shows a real screen from `App/GymJody.html` (dark theme, sample data: Arjun Reddy, Coach Ravi, Iron Temple Gym).

1. Home (frame 13): Today's workout, ready when you are
2. Your plan (19): Built for your gym, approved by your trainer
3. Exercise sets (22): Every set, one at a time
4. Help request (29): Need a spot? Ask a trainer on the floor
5. Workout streak (42h): Show up, keep the streak
6. Trainer chat (37): Your coach, a message away
7. Onboarding, Goal & schedule (09d): Your goal, your days, your plan
8. Trainer app, Plans (43): For trainers: every plan in one place. Drop this one if the trainer app ships as a separate listing.

No tablet screenshots: the app is phone only for now.

## For the developers (app build)

`android-res/` drops into `app/src/main/res/`:

- `mipmap-anydpi-v26/ic_launcher.xml`, `ic_launcher_round.xml`: the adaptive icon (Android 8+), with a monochrome layer for themed icons (Android 13+)
- `mipmap-*/ic_launcher_foreground.png`, `ic_launcher_background.png`, `ic_launcher_monochrome.png`: its layers, 108 dp at every density (108–432 px). The glyph sits inside the 66 dp safe circle, so circle, squircle and square masks all keep it whole
- `mipmap-*/ic_launcher.png`, `ic_launcher_round.png`: the older 48 dp icons (48–192 px), for Android 7 and below
- `drawable-*/ic_stat_gymjody.png`: the notification icon, a white silhouette at 24 dp (24–96 px). It's the G and J without the plates, which turn to noise at this size. Set it as `com.google.firebase.messaging.default_notification_icon` or on each `NotificationCompat.Builder`, with the lime as the notification colour

`source/gym-jody-glyph-white.png` is the glyph alone (white on transparent, 758 × 469), cut from the supplied image.

**Colours:** near black #060705 with the lime #D4FF3A (the website's lime; the app token is still #D7F45B, CLAUDE.md §3a).

## Limits

- The glyph was traced from a 1254 px raster image, not drawn as a vector. It's clean at every size here (the largest use is about 340 px wide), but the final logo should come as an SVG so the icons can be rebuilt sharper.
- The listing text is drafted in `listing.md`; Play also asks for forms that aren't images (listed there).
