# Secondary research: where to look and how

## Contents
1. Product categories to cover
2. Starting points (verify before citing)
3. Review sources
4. Industry and context sources
5. Search tactics
6. Checklist for each product
7. Feature matrix

---

## 1. Product categories to cover

A good market scan covers four rings:

| Ring | What | Why it matters |
|---|---|---|
| Direct, India | Gym management software and gym member apps used by Indian gyms | The real alternatives an owner compares us with, and what members already have |
| Direct, global | Gym and club management platforms, trainer-client apps | Mature patterns, pricing models, what scaled |
| Adjacent | Workout and AI coaching apps, wearables and health platforms, nutrition apps | What members already use and expect; integration partners |
| Analogues | Products solving the same problem elsewhere | Proven interaction patterns (for example popular-times charts for occupancy, delivery-status steps for help requests) |

**Find Indian products by searching:**
- search terms like "gym management software India", "gym app for members India", "gym CRM India"
- browse the Play Store category results
- read Indian startup press (YourStory, Inc42, Economic Times)

Confirm each product is live: a current website, store listing, and recent updates.

## 2. Starting points (verify before citing)

These are prompts for where to look, from general knowledge. They may be outdated or incomplete. Confirm every one on its own website or store page before it appears in a findings file.

| Topic | Places to check |
|---|---|
| Live gym occupancy | Planet Fitness app (Crowd Meter); UK budget gym chains' apps (PureGym, The Gym Group) for live busyness; Google Maps popular times and live busyness |
| AI-built workout plans | Fitbod; Indian coaching apps (Fittr, cult.fit); trainer-client platforms (Trainerize, TrueCoach) for how trainers review and assign plans |
| Gym and club management | Mindbody, Glofox, Virtuagym, PushPress, Zen Planner, Exercise.com (global), plus Indian gym software found by search |
| Workout logging | Hevy, Strong, JEFIT, as a benchmark for what logging asks of users and how review sentiment differs between beginners and experienced lifters |
| Wearables and health platforms | Apple Health (HealthKit), Google Health Connect, Garmin Connect, Fitbit, Zepp (Amazfit), and Indian smartwatch brands (Noise, boAt, Fire-Boltt). Check which sync to Health Connect or Apple Health, and which offer developer APIs |
| Nutrition | HealthifyMe (India), MyFitnessPal, Fittr: what they share and through which platforms |

## 3. Review sources

- **Google Play:** most Indian users are on Android. Sort by newest, then filter by rating. The 1–2 star reviews show what breaks; the 4–5 star reviews show what people value.
- **Apple App Store:** the same approach, with a different audience in India (often higher income).
- **G2, Capterra:** B2B reviews of gym management software. Owners and managers say what made them switch.
- **Reddit:** r/Fitness, r/GYM, r/india and city subreddits for members; r/personaltraining for trainers. Good for unprompted language and frustrations.
- **YouTube:** app walkthroughs and reviews show real flows when screenshots aren't public.
- **Help centres and changelogs:** they show exactly how a feature works and when it changed (and sometimes why).

When counting reviews, note the store, the filter, the date read, how many you read and the counts. Quote one or two lines, no more, with the date.

## 4. Industry and context sources

- **Industry bodies:** IHRSA (now the Health & Fitness Association) for global gym industry data; national reports on the Indian fitness market.
- **Indian business press:** gym chain and fitness startup coverage, funding and market sizing. Treat the numbers as claimed unless a method is given.
- **Regulation:** India's Digital Personal Data Protection Act (DPDP) for consent and health data, and app-store health data policies (Google Play's Health Connect policy, Apple's HealthKit rules).
- **Exercise science:** for anything touching training rules (progression, pain, recovery), use published guidance from recognised bodies and peer-reviewed sources. The rule tables still need the coach or physio review noted in `CLAUDE.md`.

## 5. Search tactics

- **Start broad, then narrow:** "gym app live occupancy" → "how busy is my gym feature app" → "crowd meter gym app review".
- **Search for the problem as well as the feature name:** "gym too crowded evening app".
- **Search in the users' words:** Hindi or Hinglish phrasing finds Indian reviews and forums ("gym mein bheed", "trainer nahi aata").
- **Use `site:`** to reach a source directly: `site:play.google.com`, `site:reddit.com/r/personaltraining`, `site:support.<product>.com`.
- **Use WebSearch `mode: "standard"` first.** Use `"extended"` for niche or recent topics, prices and availability, or when standard results are thin.
- **Batch independent searches** in one turn.
- **Read the source page before citing it.** If a site refuses automated fetches, don't retry it; find another source, or say it couldn't be read.
- **Keep private things out of queries:** no user, client or internal product names.

## 6. Checklist for each product

For each product in a scan, capture:
- **Name, URL, market** (India / global), and who it's for (member, trainer, owner)
- **The feature in question:** what it does, the flow in steps, the exact wording on key screens, defaults, and where it lives in the app
- **How it gets its data,** where relevant (for example turnstiles versus check-ins for occupancy)
- **Pricing or positioning,** if public
- **Evidence that it works or fails,** with level (measured / observed / claimed / inferred) and source
- **Notable complaints or praise** from reviews, counted
- **Date read**

## 7. Feature matrix

When comparing many products, use a matrix with **products as rows** and features as columns. It stays readable at 4 or 40 products. Cell values:
- **Yes / No / Partial**, with a short note
- **"?"** when it couldn't be verified (never guess)

Add a final row for Gym Jodi (current or planned), so the gaps are visible.
