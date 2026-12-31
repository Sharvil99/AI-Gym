# Gym Companion — App Mockups

High-fidelity, interactive HTML mockups for **Gym Companion**, a B2B platform for independent gyms. AI drafts a workout plan from the gym's equipment list, a trainer reviews it and sets every weight, and the member follows it on the gym floor with a clear path to a human trainer. Owners see whether that attention actually happened.

The mockup covers the three surfaces in the Gym Companion PRD v1.0 (the **member app**, the **trainer app** and the **owner console**) Every frame is labelled with its PRD screen ID (MEM-01 … OWN-05).

The **platform admin**, where our own team onboards new gyms, is in two separate files: `App/Platform Admin Pilot.html` (what we build now, OPS-01 … OPS-04) and `App/Platform Admin.html` (the full version for after the pilot, OPS-L1 … L5). Neither is in the PRD yet.

> Sample data: member Arjun Reddy, Coach Ravi Kumar, Iron Temple Gym (Banjara Hills, Hyderabad). Names, records and numbers are illustrative.

---

## View it

No build step and no dependencies. Open the file in Chrome:

```
App/Gym Companion.html
```

The page is a design canvas:

- **00 · Prototype**: a working phone in the centre. **Features** on the left lists every feature by app (Member app, Trainer app, Owner), with a search. Pick one and its **states** appear to the right of the phone; each state opens that exact screen in the phone, with a note on what you're seeing, and ‹ › steps through them. The **Member · Trainer · Owner** switch changes app without resetting, so you can call a trainer as the member, switch to the trainer and resolve it, then switch back and see the status change. The address keeps the state (`#p=checkin/42f`), so a link opens it.
- **01–43**: static frames of every screen, grouped by surface. Long screens scroll inside the phone.
- **Dark / Light** toggle in the top-right switches every screen.

Phones scale to your window height; the owner console frames scale to its width.

## Screens

| # | Section | Screens (PRD ID) |
|---|---------|------------------|
| 01–08 | Member · join & onboarding | Invite & verify, consent (MEM-01), invite expired, weight (optional), goal (MEM-02), experience & schedule, limits & symptoms (MEM-03), plan being built (MEM-05) |
| 09–16 | Member · before the workout | Plan in review (MEM-05), home & compact header (MEM-06), gym check-in (MEM-07), readiness check & hold (MEM-04), weekly plan (MEM-08), workout preview (MEM-09) |
| 17–27 | Member · in the gym | Active workout & offline (MEM-10), log a set (MEM-11), setup & technique, swap (MEM-12), get help, request waiting / resolved (MEM-13), pain reported, exercise on hold, workout complete (MEM-14) |
| 28–32 | Member · AI, trainer & progress | AI Coach & daily-limit fallback (MEM-15), trainer chat (MEM-16), progress (MEM-17), 4-week check-in (MEM-18) |
| 33–38 | Trainer app | Today & queue (TRN-01), help request & resolve (TRN-04), plan review (TRN-03), member record & log a check-in (TRN-02) |
| 39–43 | Owner console (web) | Attention dashboard (OWN-01), members & follow-ups (OWN-05), orientation tracker (OWN-04), equipment inventory (OWN-03), gym & staff (OWN-02) |

## PRD rules the screens follow

- **Trainer sets the weights.** Body weight is optional and never sets loads. AI drafts arrive with no weights, and the trainer can't approve until every weight is filled in.
- **Help is honest and short (4 Dec).** A request shows *Waiting* until someone resolves it: the trainer (one Resolve) or the member (Resolve, or the small Cancel button top right, in place of ✕). There are no Accept or On my way steps. Pain requests can only be cleared by a trainer. The member can say whether they got the help.
- **Pain holds only the affected exercise.** Logging that exercise is blocked and a trainer is called automatically. The rest of the workout stays open, and only a trainer can clear the hold.
- **Only the gym's equipment.** Plans, swaps and plate loading use only the gym's equipment list. Our team adds the full list in one go during setup, with no trainer verification step and no half-done drafts. The owner can mark a machine out of order, and plans skip it. Swaps wait for trainer approval. There is no "machine free now" claim without an occupancy signal.
- **Facts from logs.** Actual weight and reps are logged next to the plan. Summaries use logged sets only, with no calories or recovery percentages.
- **AI is bounded.** Standard answers come from approved cues and the plan; free text is the only AI path. At the daily limit, quick answers, logging and trainer help keep working.
- **Attention counts humans.** Owner coverage metrics count logged trainer check-ins, not automated messages or AI chats. Retention stays hidden until membership dates exist.

## GymJody website (9 Dec)

`Website/index.html` is the master brand website: "Go solo. Never alone.", the beginner insight, how coaching works, a scroll-linked How it works, walkthroughs for members, trainers and owners (a video-style player of real app screens), privacy and safety, and a For gyms section. The screens are images in `Website/assets/screens/` (exported from `App/GymJody.html`). To send one file, run `python3 Website/make-share-file.py`; it writes `Website/gym-jody-website-share.html` with the screens embedded. Copy and brand come from the 9 Dec brand brief and are still proposals.

## GymJody (beginner member app)

`App/GymJody.html` is a separate, simpler version of the member app for beginners, plus its trainer app: 138 screens (85 member, 53 trainer app, 17 of them for the owner or a manager) and one interactive prototype phone. Jump between the member, trainer and owner sides and the state carries over. The owner and managers sign in to the trainer app; there's no separate owner console.

- **Sign in with a phone number.** Enter the number the gym has on file, then a 6-digit code. A new number the gym has added continues to Invite & verify (the invite shows who added them and doesn't expire, so frame 06 "Invite expired" is gone; user, 27 Nov); a returning member goes straight to Home; a number no gym has added gets "This number isn't linked to a gym" with Try another number. The prototype panel's Phone number switch shows all three.
- **4-step onboarding:** Body → Goal & schedule → Your health → Before you start (the warning signs became their own step on 2 Dec; on 3 Dec it was renamed and gained a note for the coach; on 4 Dec the warning signs were removed and a share consent added). The header shows the same glowing step segments as Add member, with "1/4"; tap a done step to go back.
  - **Body** is one screen: an "Upload body scan" row (DEXA or InBody, PDF or photo), then Gender (Male / Female, required), Height & weight, then Body composition (optional: body fat, lean mass, fat mass, visceral fat). A report fills every value; without one, the member picks height and weight. Height and Weight open a sheet with a vertical scroll wheel and a cm / ft or kg / lb switch at the top right (the same setting as Settings → Units; stored in cm and kg; 08a, 08b). Body composition opens the same sheet: body fat in % with no switch, lean, fat and visceral fat (two decimals) in kg or lb with weight, and Clear for a value already set, since it's optional (08c, 08d). Every value stays editable.
  - **Goal & schedule** is one screen: goal, training so far, gym experience (None yet, Under 3 months, 3–12 months, Over a year), days per week (1–7) and time per session (15–180 min), and diet (Veg / Eggetarian / Non-veg / Vegan). Since 4 Dec one answer style: the choices are 2-column tiles with a check ring, and Days per week and Time per session are two stacked rows (value and a chevron on the right) that open the scroll wheel. Diet has five equal tiles, Pescatarian included. **Preferred days (9 Dec):** seven day tiles under Schedule (Mon first, multi-select), the days the member can come; Jod.ai puts the workouts on them. They're optional until Days per week is set; then at least that many must be picked (the note reads "5 or more", orange while short, and Continue waits). The trainer sees Preferred days on the plan review and the member record (09c, 09d). Nothing on the step is pre-selected (Main goal and Gym experience are required, Schedule is optional), and an empty field has a dashed outline while a filled one is a solid card. Frames 09a, 09b.
  - **Your health** (rebuilt 1 Dec, restyled 2 Dec to match Goal & schedule: 17px questions, No / Yes tiles, one flat list of slim two-column tiles per question with a check ring, no groups): two questions here; the third is step 4, Before you start. Any medical conditions? (No / Yes, then one list: heart condition, high and low BP, asthma, diabetes, thyroid, PCOS / PCOD, arthritis, pregnancy, Something else to type). Any injuries or pain? (No / Yes, then one list of body areas head to toe, ending in Somewhere else to type; Recent / Long-term per area was taken out on 2 Dec, see `FEATURE-BANK.md` #27). During exercise, do you ever get any of these? (chest pain or tightness, dizziness or fainting, unusual breathlessness, racing or irregular heartbeat; any of them holds the plan). Today's pain is asked in the pre-workout check instead. The trainer sees all of it on plan review and the member record (frames 10, 10a, 10b, 10c). On 7 Dec Somewhere else / Something else became **Other**, and the trainer's plan review and member record show the answers in two rows, Medical conditions and Injuries or pain, with typed answers as "Other: …" in their category.
  - **Before you start** (step 4): "Anything your coach should know?", an optional box for anything else (shifts, an old surgery), then "Share my health answers with Jod.ai and Coach Ravi", which must be ticked before Build my plan turns on. It's the only place the health answers are agreed to: the consent screen before step 1 has Terms & privacy and Location only (4 Dec), and Privacy & consent lists it as Health answers. The trainer sees the note quoted as "Note from …" on plan review and the member record (10c, 10d).
- **Body scans instead of progress photos.** Photos are gone for privacy: nobody, our team included, should hold members' photos. The scan report file is kept for the member and their trainer. Engineering: encrypt it at rest, serve it only to those two, and build no admin or support view of it. Progress shows the latest scan and the change since the first scan of the same type (DEXA and InBody read differently, so they aren't compared). Members can upload a scan any time, and the 4-week check-in asks for one (optional). A scan's weight counts as that day's weigh-in.
- **No QR check-in.** The phone's location is checked once, when the member taps Start workout, against the gym's location from the admin, a Google Maps link (100 m radius). Inside: straight to the body check. Outside or location off: "Are you at Iron Temple?" Yes counts the visit and logs the mismatch as a location issue; No means the session isn't a visit and trainer help is hidden. Opening the app at the gym offers today's workout. No background tracking.
- **Other days on the week strip (27 Nov 2026).** Tap a day on Home's week strip and the day card switches to it. The picked day is filled; today keeps an accent outline. Start workout exists only on today's card.
  - **A done day** shows the time, exercises done and how many were rated. View summary opens that workout read-only: reps and weights from that day's plan, and how each exercise felt.
  - **A rest day** shows the plan's note for the day (easy walk, full rest, mobility) and the next workout, which opens that day.
  - **An upcoming day** shows what's planned. View workout lists the muscles, exercises and weights, with no Start.
  - **A missed workout** is tagged Missed, with a ring instead of a dot on the strip; its figure is dimmed. View workout shows what was planned.
  - **The next visit does the missed workout (4 Dec).** Today's card shows it with a "Missed Thu" tag and Start, even on a rest day; every workout after it moves back one session, so nothing is skipped (14m on a rest day, 14n on the next workout day). In the sample, Thu 12's Full Body A was done on Sat 14.
  - **Swipe for the previous 7 days.** The strip follows the finger: drag right and last week slides in, drag left for next week; a short drag snaps back. A trackpad swipe works too. Above the strip, a week label (This week / Last week / Next week, with dates) has ‹ › arrows, which give mouse and screen-reader users the same paging (a swipe can't be the only way, per WCAG 2.5.1). There's no Today button: the arrows or a swipe bring you back, and today keeps its outline on the strip. The label hides when the header collapses on scroll, and the day names shorten to single letters (M T W T F S S), crossfading as the header shrinks.
  - **Home split (2 Dec).** Today's card and **Up next** (the next workout) on top. Below them a separate **week summary panel** (a lighter rounded surface with a soft shadow) holds the Training program card, the workouts and visits tiles and the muscle rings, and follows the week picked in the strip. Its title row has ‹ date range › arrows to switch weeks (swiping the strip still works). Scrolled up, the panel's title pins under the greeting row, the week strip folds away, and the panel joins the screen (no rounded top or shadow, page background, normal cards), so header and title read as one bar (frames 14k, 14l). The Your trainer card is no longer on Home; messaging lives in the Trainer tab.
  - **Muscles (30 Dec).** Tapping **By muscle** opens **Muscles** for one workout day of that week (the day picked in the strip, otherwise today). The week's workout days are tiles at the top. The whole body is shown front and back: drawn as one shaded silhouette, each muscle coloured by **strain** on a heat scale (Light pale yellow · Moderate amber · High deep orange; no red, which is for pain): a main set (the exercise's first muscle) counts 1, a supporting set ½, 10 min of cardio ½; 5 or more is High, 2.5 or more Moderate. Then Muscles · Sets · Cardio, and a **Breakdown** of each muscle, most strain first: its strain, main and supporting sets and cardio minutes, and the exercises that work it (two, then +N). Target muscles on the workout list and on another day's view has a **Breakdown** link to the same page. It shows only what the plan holds; soreness isn't recorded per muscle (frames 14o, 14p, 14q).
    - **The body is 3D, made in code (30 Dec).** A neutral mannequin drawn with WebGL in the page: no model file, 3D library or artist. Drag turns it, **↻** at the top right turns it back to the front (grey while it's there; it replaced a Front / Back switch on 30 Dec), and a tap names the muscle under the finger with its strain. It turns in when the page opens. With reduced motion it doesn't animate; without WebGL the 2D front and back figures show and ↻ is hidden (frame 14r is dragged round to the back). For developers: the body is a list of rounded shapes (`B3D` in the file: 67 that shape it, and 9 "paint" shapes that only colour it, so the trap reads as one kite and the lats as one sheet), turned into a mesh of about 25,000 points when Muscles first opens (about 0.6 s on a laptop, not yet tried on a low-end phone). Its build and fibres follow an écorché reference (31 Dec): fibres run along each muscle, fan in to where it attaches, or run parallel (abs, lower back). Grooves set the muscles apart (31 Dec): between muscles, between the heads of one muscle, round each muscle's edge, and down the middle of the chest, abs and glutes. They're worked out per pixel with the `OES_standard_derivatives` extension, and are plain lines on a phone without it. The serratus, adductors and tibialis are drawn but not tracked: never coloured by strain, and a tap names nothing. Since the grooves, each redraw costs about 1.6× (about 9 ms for a 600 px view on a laptop), so check dragging on a low-end phone. The live app can port this code into a WebGL view, or we export a model file (GLB) for its 3D library.
  - **Muscles worked (30 Dec; on Home since 31 Dec).** On the Home tab under the gym map (it was right below today's workout card on what is now the Workout tab), with ‹ › for earlier weeks and no card around it: the same 3D body stands on the page and shows what the week's workouts built up. Every workout done that week counts (today's once it's finished; missed and upcoming ones don't), scored as on Muscles and added up: High at 10 or more, Moderate at 5 or more. The title row gives the week and the count ("This week · 1 of 3 workouts") and follows the week picked in the strip. Drag turns the body, a tap names a muscle, and **↻** at the top right turns it back to the front (grey while it's there). It's called Muscles worked, not Soreness: the app knows the sets done, not how sore the member is (the PRD rules out estimated recovery, `FEATURE-BANK.md` #12). In the prototype it turns in once it's in view (frames 14s, 14t after today's workout, 14u a full week). For developers: every body on a page shares one WebGL context.
  - History goes back through the previous 4-week program (from Mon 12 Oct, Mon/Wed/Fri, a step lighter) and forward to the end of this one (Sun 6 Dec, the check-in); past either end the strip rubber-bands. In the sample data Thu 12 Nov was missed, which matches the 4-week check-in's "4/5 workouts" and the Progress visits.
  - The new frames are numbered 14a–14g (14d shows a swipe mid-drag) so existing frame numbers, and the Figma mapping, stay the same.
- **Home and Workout tabs (31 Dec).** The member lands on **Home**: Today's stations with **Start workout** beside the title (the workout's name and stops under it), the gym map, and the 3D body (Muscles worked) below. The calendar page (today's card, the week strip, Up next, the week's summary) is the **Workout** tab. **You're at Iron Temple** shows the whole gym in the sheet, nothing lit, with the member's avatar face as a ringed you-are-here pin inside the entrance (frame 15).
- **The gym map (31 Dec).** An isometric drawing of the gym with every station on it, one station lit at a time with a label card (exercise, station · N of M). On Home it steps through today's stations until the member taps one; the workout list has the same map above the exercises, on the current or next one; a row in the list, or **· Find** on the exercise's station line, opens **Find**, that one station alone on the map. The prototype uses sample art (the product designer's concept of another gym, placed as Iron Temple's); each gym's own map is to be made at setup (frames 14v, 14w, 20d, 20f, 22c).
- **Session length (31 Dec).** **How long do you have?** is the first question on Before you start: **− 40 min +**, 20–60 min in 5-minute steps, with how many exercises Jod.ai fits into it ("6 exercises"). Continue opens the **workout page** already fitted to that time, with **Start** alone (it was on today's card, then beside Start on the workout page, the same day; frame 17g). Start → location → Before you start (Continue) → workout page → Start. Jod.ai fits the day from the approved plan only: longer runs the cool-down cardio longer; shorter trims the cool-down to 5 min, then leaves out strength exercises (a muscle another exercise already works first, then from the end; 5 min each). Left-out exercises show under **Not today** on the workout list, and every count follows (frames 20h, 20i, 20j, 20e). **Deviation from the PRD:** the member changes today's length; the trainer approved the plan, not today's cut. Nothing new is added, no weight changes.
- **Before you start (31 Dec).** After Start, once the phone is at the gym: **How are you today?** with five sliders set by feel (Feeling, Sleep, Energy, Soreness, Stress, each with its best answer on the right; drag the handle or tap the bar, the bar stays grey until then, the fill turns from red through yellow to green with how good the answer is, a word follows, no numbers, Start waits for all five), then **Are you sick?** and **Are you injured?** (optional No / Yes switches that start on No; sick asks What's wrong?, injured asks How bad? and, optionally, Where?). The session length is set on the workout page that opens next. Jod.ai shows what it changes for today, never heavier than the approved plan: As planned; Lighter today (weights about 10% down on a low day, or when sick); Rest today offered for a fever, body aches or an upset stomach; the workout on hold for dizziness, chest pain or a severe injury (Ask a trainer to come over); an injured area's exercises on hold, the ones that use it lighter (frames 17–18, 20g, 22d). **Deviation from the PRD:** weights change for today without a new trainer approval, only downward; the trainer approved the plan, and the injury report reaches them. Replaces the three-tile How's your body today? (`FEATURE-BANK.md` #53).
- **Exercise screen: the machine, then the demo, and recording a set (31 Dec).** The top of the screen is a stage. Before the first set it shows the gym map cropped to the machine, lit, with its name under it; the first set done (or recorded) switches it to the exercise's demo video (the MoveIt library's, which shows the muscles worked; a drawn placeholder in the prototype), and a Map / Demo switch beside the exercise name goes back and forth, so nothing covers the map or the video; a tap on the map opens it full screen (no Find button on this screen). The exercise progress bars sit in the sticky header. The front and back muscle figures that sat above the card are gone (`FEATURE-BANK.md` #54). Under the stage: the name, one row of chips (Supervised, the station), How to · Swap · Trainer as three slim pills, then the current set's Set · Reps · Weight in one panel (three equal, centred columns) and the sets. Every set's bottom bar is **Record set N** and **Set N done** side by side, with **Couldn't complete** as a text button under them: one tap for a set done as planned (no Start step; `FEATURE-BANK.md` #57). A pencil in the top-right corner of the set panel opens **Edit sets** (frames 22o, 22p): − / + for each set's reps and weight, remove a set, Add set, Reset to today's plan, Save; done sets are locked, and changed values show "was" under them. The demo opens full screen like the map (frame 22l), with ⓘ for How to over the paused video: the steps and safety tips (22m). Record opens the camera, with a line on top saying whether the framing is right (orange with what to change) and ⓘ for how to set the phone up (frames 22j, 22k): the app counts the reps live and stops at the plan's count, then gives form points (what went well, what to work on) and **Save set N** with the counted reps (frames 22, 22c, 22e–22i). **Cardio:** Start timer opens a full-screen timer with Restart, Pause and Done, and ⌄ back to the exercise, where the map stays and a tap on the ring reopens it (frames 21, 21a). The video stays on the phone. **Deviation from the PRD and the 25 Nov rule:** the camera films the member, on the phone only, nothing saved or sent (needs the privacy review); and a short count adjusts the next sets like Couldn't complete. **Deviation from the 25 Nov rule ("members never type weights or reps"), 31 Dec, at the product designer's request:** members can change today's reps, weights and number of sets with Edit sets (steppers, no typing). Jod.ai still builds the plan and the trainer still approves it; the change is for today, and Jod.ai and the trainer see it (defaults to confirm).
- **Edit, swap, remove and add exercises on the workout page (31 Dec).** A pencil on each exercise opens its sets with Swap and Remove. Removing the only exercise for a muscle today asks first, with every alternative to swap to, or Remove anyway; otherwise it goes with Undo. Add exercise lists every exercise the gym can do, with search, the removed exercise's alternatives first. Frames 20l–20r. **Deviation from the PRD and the 25 Nov instant-swap rule, 31 Dec, at the product designer's request:** members can swap to, or add, exercises the trainer didn't approve with the plan (any the gym's equipment allows), and remove exercises. Approved alternatives are marked and listed first. Today only; the approved plan doesn't change (defaults to confirm).
- **Around the workout (31 Dec).** After Before you start, the workout page opens with one line on what Jod.ai changed today: As planned, Lighter today, or Adjusted for an injured area (20k). **Mark all done** asks "As planned?" (Yes, as planned / Some sets were short) and flags the filled sets as marked, not logged, so Jod.ai weighs them less (30e). After the workout the score comes first: How was your workout? → the workout sticker → the streak sticker at a milestone → Home (34g, 34c, 34e).
- **Measure with camera (31 Dec, optional).** On Your body, under Height & weight: the phone's camera estimates height while the member stands still for 3 seconds; Use puts it on the Height tile. It runs on the phone: no photo is saved or sent. Height only. **Needs the privacy review**, since it reopens the 25 Nov call against body photos (here nothing leaves the phone) (frames 08f–08i).
- **No logging.** Jod.ai's plan sets sets, reps and weight (weights can differ per set), and the trainer approves the plan. The exercise screen shows the current set's reps and weight in large type and lists every set; members tap a set when it's done (with an explicit Undo).
- **Couldn't complete, set by set.** "Couldn't complete" sits next to "Set N done" and opens a number scroller: the selected number sits large on a lens and its neighbours fade; drag or tap (0 = not done). The exercise carries on.
  - **Beginner rule:** missed by 1–2 reps keeps the weight; missed by 3 or more drops the remaining sets about 10% (shown as "35 kg · was 40"). Undo restores the plan.
  - **Parked (26 Nov 2026).** Set-by-set tracking and adjustment will leave GymJody in the next phase, because it asks too much of members. Its rules, reasoning, screens and a working prototype are kept in the [Feature Bank](FEATURE-BANK.md). So is the make-up set design: after 0 reps, an extra set at a lighter weight so the member still completes every planned set.
  - **Feedback (30 Dec):** nothing is asked after an exercise; finishing one goes straight to the next. The workout gets one score at the end (How was your workout?). An exercise can still be rated from View summary.
  - **Colour:** reps are orange when short ("32/36") and green when complete ("36/36"). Weights and feelings stay neutral.
- **Pain and stop states are calm.** Red (#E5534B dark, #CF222E light) is only an accent: the alert icon, the selected option's border and check. Hold and medical-guidance boxes are neutral cards; nothing is a filled red box.
- **Instant swaps.** The trainer approves each exercise's alternatives, with their own weights, as part of the plan, so a swap doesn't wait for anyone. Pick one and it switches; "Back to …" restores the original. Swaps work until the first set is done or the cardio timer starts, then the options are greyed out.
- **Check-in every 2 weeks (7 Dec):** a pop-up when the two weeks end (✕ puts it off until the next app open), in two steps. Profile's **Workout streak** card opens the streak on its own page, without the check-in steps (42h); below the streak, the month as a calendar on a glass card (done, saved, missed, to come, a band joining each streak; swipe or ‹ › for other months, a month dropdown) and the five longest streaks (42i–42k, 8 Dec). The streak carries across plans and comes from one workout history, the same one Profile's numbers add up from. On this page the headline and its line are one short paragraph above the six workouts. **4 to 7 workouts a week (9 Dec):** the row holds the plan's two weeks however many there are (up to 14), with smaller circles and the day over the date (one letter at 6 or 7 a week); samples 42l–42o show a member on each (saved, a new best, frozen, restarted). In the prototype the menu's 2-week check-in opens the pop-up as it comes on Sun 22, when the two weeks are over. Step 1 is a Duolingo-style streak: a drawn, flickering flame, the number of planned workouts done in a row, the best streak, the six workouts in one row, and a headline and line for how it went (every workout: "Unstoppable"; one miss saved because the member came back for the next: "Streak saved!"; misses too close to save: "Back on fire!"; the last one missed, save pending: "Your streak is frozen"; lost: "So close" or "Let’s get you going again"). One miss is saved if the next workout is done; then it takes 3 in a row before another can be. Step 2 asks only what Jod.ai needs to rebuild the plan (8 Dec): the current weight (on the picker, starting at the last one logged) and three questions about the two weeks (how the workouts felt, progress, how the body felt); Send waits for all four. The body scan, body composition and the trainer-availability question were removed (Feature Bank #47); scans are still uploaded on Profile. The week-4 check-in feeds Jod.ai's plan rebuild. It replaced the 4-week check-in.
- **Trainer chat (8 Dec, frame 37):** the Trainer tab opens the chat with Coach Ravi over the tabs: no tab bar; a frosted top bar that messages scroll under, with back (to where the member came from), Ravi's photo (green dot when on shift) and name, and ⓘ: it (or the photo and name) opens his profile (role, today's shift, experience, degree, certificates, since), and back returns to the chat. No Call or Message buttons: the app has no calling, and the message bar is right there; help during a workout is the exercise card's Trainer button.
- **Notifications (10 Dec, 13b, 13c):**
  - **What it lists:** the bell on Home opens what happened: Coach Ravi's messages, the 2-week check-in, plan updates, the weekly summary, the streak, a resolved help request, a membership ending.
  - **Read state:** today's are unread until opened or marked read, and the bell shows a dot only while something is unread.
  - **Rows and gear:** a row opens what it's about. The gear opens the alert settings, which decide what reaches the phone; the list keeps everything.
- **Menus that now open (10 Dec):**
  - **••• on Your plan:** Plan history (19a).
  - **••• on the workout list:** Edit order, and during a workout Mark all done and Finish workout (20c).
  - **ⓘ on Jod.ai:** About Jod.ai (35a).
  - **Weeks 3 and 4 on Your plan:** they open (19b).
  - **Up next on the exercise screen:** opens the workout list.
  - **Chats:** attach and camera add a photo, on both sides (37a, 70a).
- **Every top bar floats (10 Dec):** on every page the back button and the top bar stay put and frost once content scrolls under them.
- **Trainers (7 Dec):** Settings → Trainers (above My gym) lists the gym's trainers with photo, experience and today's shift; each opens a profile with experience, degree, certificates (the count; tap it for the list, 8 Dec) and since when they've been at the gym.
- **2-week check-in step 2, reworded (7 Dec):** Body measurements (optional: weight from the last log, an InBody report, composition), then The last two weeks: how the workouts felt, progress noticed, whether Coach Ravi was available, how the body felt during workouts.
- **Report a problem (7 Dec; photo button moved 8 Dec):** an image-plus button inside the What happened? box adds a screenshot or photo (optional); the photo shows under the box as a thumbnail with ✕ to remove, in the member and trainer apps.
- **Date of birth and InBody (7 Dec):** onboarding step 1 asks the date of birth (required; a day · month · year wheel, frame 08e), shown to the trainer as age. Body scans are InBody reports only.
- **Profile (7 Dec):** visits, stats, body weight with Log weight, Height and Age tiles under it, and the latest body scan as a list of values (InBody in the sample); the per-exercise weights and the body measurements table moved to the Feature Bank (section H). The workout screen's ✕ / ••• header stays at the top while scrolling.
- **Trainer help in the action row.** How to · Swap · Trainer sit together on the exercise card. Trainer is the accent item with a ripple, and during a request it shows Waiting. There's no floating button.
- **Today's order is the member's (4 Dec; designed in the Feature Bank on 3 Dec).** **Edit order** (beside Approved on the workout list, and in the ••• menu) lets the member drag exercises into another order; done ones, the one in progress and the warm-up stay put; Reset to plan order. **Do later** (••• menu) moves the exercise in progress to the end of today's list and opens the next, with Undo for 5 seconds; like Swap it locks once a set is done. The plan itself doesn't change; Jod.ai and the trainer see the order actually done (20a, 20b, 30d).
- **Mark all done (4 Dec).** For a member who did the workout but didn't tap every set: on the workout list during a workout (beside Resume) and in the ••• menu; asks once, then every set left counts as done (holds stay on hold) and the summary opens (30e).
- **Supervised and safety on the exercise (4 Dec).** A supervised exercise shows an orange Supervised tag with who watches. Each exercise has safety tips: the first sits under the station line (+N), and How to lists them all under Safety (22b, 26). Tips need the coach / physio review.
- **Timer only on cardio.** Treadmill, bike and similar have a countdown with pause and done. There's no rest timer and no running workout clock; total time only appears in the summary.
- **Feedback feeds the plan.** Jod.ai uses the workout score, any exercise ratings and short reps when it builds the next 4-week plan; the trainer sees them when approving it.
- **Jod.ai, the AI coach:** it builds the plan on day one and restructures it every 4 weeks from progress and feedback; the trainer approves each version. In between, it answers questions in its own tab (with sources and a daily limit), and anything about pain or weights goes to the trainer.
- **Summary and progress** show time, exercises done, cardio minutes and how each exercise felt, plus the plan's weights over time. There's no volume or "best lifts", since members don't log weights. The workout sticker (30 Dec) is the exception: its **Lifted** number is weight × reps over the sets marked done, from the plan's weights (to confirm).
- **After the workout (30 Dec).** Finish workout (or Mark all done, or the last exercise) leads to three screens, then Home:
  - **Workout sticker (34c, 34d):** "Workout complete! 💪" ("Workout saved" when finished early) and a split card, the same in both themes: the muscles worked on a dark side; time, exercises, sets, weight lifted, cardio and the streak on a white side. Continue, with Share under it.
  - **Streak sticker (34e, 34f):** only at a streak milestone (3, 5, 7, 10, then every 5, or a new best). A story-shaped card with the flame, the streak, since when and the best, to share as a WhatsApp status or Instagram story (Share opens WhatsApp status, Instagram story, Save image, More). Its content opens full screen first, then shrinks into the card. Continue, with Share under it.
  - **How was your workout? (34g, 34h):** one score for the whole workout: swipe or tap one of three drawn faces (Too easy, Just right, Hard). Save stays off until one is picked; Skip, under Save, goes Home. No text box.
  - The summary page (34) opens from View summary on Home.
- **States with their own frames (30 Nov 2026).** These were already in the prototype; now each has a frame, numbered with a letter suffix so existing numbers stay:
  - 07a and 40a: a body scan report being read (Save waits)
  - 10a: soreness on the health check, which doesn't hold the plan. It turns amber when picked (a warning; sharp pain stays red)
  - 16a: "Are you at Iron Temple?" with location off
  - 22a: Home with a workout in progress (Resume, and the bar back to the exercise)
  - 30a: a help request resolved, with "Did you get the help you needed?"
  - 30b: the ••• menu on an exercise (Do later, Edit order, Mark all done, Report pain, Finish workout)
  - 30c, 38a, 38b: the confirmations below
  - 33a: a workout after answering No (not at the gym: no Trainer button)
  - 34a: Home after today's workout
  - "Cancel request" is now grey, not red, since red is for pain only.
- **Log out asks first (30 Nov 2026).** Log out stays red in Profile → Settings (the gear at the top right of Profile; the tab was called Progress until 2 Dec). Tapping it opens "Log out?" with the signed-in number, Log out (red) and Cancel. Signing in again is the normal phone number and code (frame 38a).
- **Actions that would end a workout ask first (30 Nov 2026).** Two actions do:
  - **Log out during a workout:** "You're in the middle of a workout" with how many exercises are done; Continue workout returns to the exercise, Finish and log out saves the workout, then logs out (38b).
  - **Finish workout with exercises left** (••• menu): "Finish workout?" with how many are done; Continue workout / Finish workout (30c). With nothing left it finishes straight away.
  - ✕ on the exercise doesn't ask: it only minimises the workout, which keeps running with a bar back to it (22a).
- **Log weight** sits in the Body section header on Progress. The sheet is prefilled with the last weigh-in, with −/+ 0.1 kg or typing. It's one entry a day (logging again replaces today's), and the number, change since Aug and chart update straight away.

- **Error, waiting and edge states (30 Nov 2026).** Designed after the missing-states audit (group 2):
  - **Sign-in code errors (02a, 02b).** A wrong code turns the boxes orange and says how many tries are left, with Resend code. Three wrong codes lock the code step for 15 minutes; Change (number) still works. Errors are orange, not red.
  - **Unreadable body scan (07b, 40b).** "Couldn't read this report" with Try another. In onboarding the member can still type height and weight; the unreadable file isn't kept.
  - **Plan ready (13a).** Once, after the trainer approves the plan a new member was waiting for: "Your plan is ready · approved by Coach Ravi · today", View plan, dismiss.
  - **Today is a rest day (14h).** Today's card shows the plan's note and the next workout. No Start, and no workout dot on the strip.
  - **No trainer on shift (28a).** Get help turns the call options off and leads with Message Coach Ravi. Reporting pain still holds the exercise and tells the trainer.
  - **Still waiting after 3 minutes (29b).** The request says "Still waiting" with Send again, Message, Resolve and Cancel.
  - **Pain outcomes on the member's phone (32a, 32b).** Cleared in person: the hold lifts and the card says "Cleared by Coach Ravi · 6:27 PM". Kept on hold today, or medical help advised: the exercise stays on hold and the sheet says so. Other outcomes are named ("Coach Ravi · Spotted the set").
  - **Finished early (34b).** Workout saved; an exercise with some sets done shows "1 of 3 sets", untouched ones Skipped.
  - **Settings (38j, with 38a–38i).** Its own page behind the gear on Profile (2 Dec; it used to sit at the bottom of the page). Every row opens. Theme (2 Dec): Dark or Light, each a small preview; it applies at once. Units uses the same big tiles (previewing the member's own weight and height in each unit), and Diet is a vertical list of big rows (4 Dec). **Schedule (9 Dec; 10 Dec, 38q, 38s, 38r):** Days per week is a locked settings row (a tap says "Change it at your 2-week check-in · Sun 22"); Preferred days (seven day tiles) stay editable, with onboarding's rule: at least as many days as workouts a week, or Save stays off. New days move the same workouts from next week. The number of days changes in the 2-week check-in's **Your schedule** (42p), which feeds Jod.ai's next plan. Report a problem starts with an Issue type dropdown (App or technical issue, Gym issue, Trainer issue, Other); Send needs a type and a description (38k, 38l). Privacy & consent: the required consents with the date agreed (locked; withdrawing them means deleting the account), the location toggle, how many body scan reports there are and who can open them, and Delete account (red, asks first). Notifications: help requests, plan updates, trainer messages. Units: kg or lb, cm or ft. Diet: the four options. My gym: gym, branch, trainer, member since, sign-in number, Directions. **Report a problem** (4 Dec, before Log out): Problem or Feedback, what happened, an optional screenshot; Send stays off until something is written. It goes to our team with the app version and phone model attached (38k).

### GymJody trainer app (frames 43–68)

The trainer's three jobs, one tab each:

- **Plans:** approve Jod.ai's plan, or regenerate it.
  - **Three groups (9 Dec):** one list with **Injuries** (a member reported one; they change the next workout, so they come first), **New members** (first plans; a held plan on top) and **Check-ins** (plan changes after a check-in), each with its count. Each row shows its deadline, the member's next workout ("First workout Sat 21", "Next workout Today"), instead of the time waiting. A plan Jod.ai is rebuilding stays in its group with a Rebuilding tag; approved plans are one row at the bottom (43, 43a, 43c). The tabs it replaced are Feature Bank #48. Every row opens that member's plan (in the prototype too).
  - **Each review opens on what needs the trainer (9 Dec):** an injury on the report (area, or "Not given"; how bad; when) and then what Jod.ai changed for it, each with its reason (exercises for that area on hold until the trainer clears them, others lighter; 44d, 44e); a check-in on the member's answers (weight, how the workouts felt, progress, the body) and then what changed and why (44a); a new member on **What to check**: flags tied to their exercise first, the health answers and the note, and the routine checks as two lines (44). Then every exercise of both workouts (Full Body A and B) with sets, reps and the weight for each set (held ones tagged), and the onboarding profile at the end. The two injury samples are sample data until the member's Report injury is built.
  - **No silent skip (44b, 4 Dec).** When the health answers include a condition on the hold list (prototype: Heart condition; until 4 Dec, a warning sign during exercise), Jod.ai doesn't build a plan, and the trainer is told rather than seeing nothing: the row comes first in Plans with a **No plan** tag and the reason, and opening it says "Jod.ai didn't build a plan" with the reasons. **Clear to train** has Jod.ai build v1 (then the normal review); **Advise a doctor** keeps it held and notes it. The member sees No plan yet and a Trainer check step (12a).
  - **Health answers go to Jod.ai (4 Dec).** The plan request includes the medical conditions, injury areas, the member's note and the diet; the review's Checks start with "Built with the health answers" and list them.
  - A **4-week update** (44a) lists what Jod.ai changed from the last version, each with its reason ("Too easy in 3 of 4 workouts"), before the trainer approves.
  - **The trainer never types weights.** The bar has **Regenerate** and **Approve**. Regenerate opens one box of instructions for Jod.ai, about the whole plan or any exercise in it ("Leg press heavier but fewer reps"); it stays off until something is written (46). Exercises in the review are read-only. (Until 3 Dec the trainer tapped an exercise and picked one fixed change; the product designer replaced it because one change at a time couldn't say "heavier but fewer reps" or anything about the whole plan. `FEATURE-BANK.md` #30.)
  - Jod.ai rebuilds the plan, and the next version comes back for review with **Changes from v1**: the instructions quoted, then each changed exercise (weights, then sets × reps), with "was" values in the lists. The member sees "Being updated" in the meantime, and workouts stay locked.
  - Approving applies the new version to the member's workouts.
- **Tabs (4 Dec):** Plans · Help · Members · Messages · More (the owner: Members · Trainers · More). More has a hamburger icon (8 Dec; it was •••). Messages lists the trainer's own members and opens the chat that is the other side of the member's Trainer tab. More starts with a compact card (name, phone, today's shift) that opens Profile (the full card, then this week's numbers), then Equipment (mark a station out of order), Notifications, Theme, Report a problem and Log out. Help is Open, Resolved today and History.
- **Help:** open requests and resolved ones.
  - Every open request shows Waiting and one Resolve, on the card and on the request screen; any trainer on shift can resolve any request (no Accept or On my way since 4 Dec).
  - Spotting resolves in one tap; pain and equipment ask for an outcome. For pain, "Cleared in person" lifts the exercise hold; "Keep on hold today" and "Advised medical help" keep it.
- **Empty lists (30 Nov 2026).** No plans to review (43a), No open requests (50a, Resolved today stays) and a member search with no matches (54a) each say so; the sort label keeps its space but hides.
- **Trainer and owner states (30 Nov 2026, group 3 of the audit):**
  - **Staff sign-in and account (43b).** In the prototype a trainer's or owner's number signs in with the same phone and code and opens the trainer app (Plans) or the owner view (Members). Tapping your own photo opens the account: name, role, sign-in number, branch, today's shift, and Log out (red, asks first).
  - **New request on another tab (54b).** A banner shows the member, station and type (pain is marked) until it's seen; tapping it opens the request. Owners don't get it.
  - **Help history (50b).** Under Resolved today, History lists every resolved request by day, with who resolved it and how long it took; filters All, Mine and Pain count from the list.
  - **Member record states (55a, 55b).** A plan waiting for review has Review in the record; with an exercise on hold, the Help request tag opens the request.
  - **Owner: a trainer who's off today (66a), and moving members (66b, 66c).** Move members on a trainer's page turns the list into a selection: tap members, or Select all when someone is leaving. The bar shows "Move N members" and opens the trainer picker; only the selected members move. One member can still be changed from their record.
  - **Adding members (66d).** Next to Move members, Add members pulls members from other trainers into this one. The list is grouped by current trainer (with each trainer's count and Select all), with a search. The bar says where the selection comes from ("From Ravi 2 · Imran 1") and adds them in one tap. Background: `research/2026-11-30-assigning-members-to-trainers.md`.
  - **Adding a trainer (65a–65g).**
    - **Entry:** an icon-only add button in the Trainers header.
    - **Fields:** name and phone number, then degree, certificates, years as a trainer and the month they joined the gym (all optional, 8 Dec; members see them on the trainer's profile). No shift yet.
    - **Duplicates:** a number that's already a trainer, the owner, a member or invited is caught.
    - **Steps (1 Dec; three added 8 Dec):** the same big type as Add member: Name, Phone number, Degree (the letter keyboard gets a . key), Certificates (a list: Add puts one on, × takes it off), Experience (Years as a trainer and At Iron Temple since as big rows that open wheels). Name and Phone stay off until filled; the rest are optional, so their button is always on. A number in use is caught on Next from the phone step.
    - **Confirmation:** the number the trainer signs in with, the degree if one was entered, and their member count (0), plus **Add members** to give them members straight away.
    - **Managers:** added by our team in the admin, not by the owner.
  - **A trainer's profile (8 Dec, 66, 66h, 66i, 73).** The owner's trainer page has a Profile card (degree, certificates, experience, at the gym since) with Edit, which opens Edit profile; the certificates count opens the list. The trainer sees the same on their own Profile, read only.
  - **Removing a trainer (66e–66g).** A member is never left without a trainer.
    - **Where:** Remove trainer is a red row at the bottom of the trainer page.
    - **If the trainer has members:** "Move members first" opens, and Move N members starts the same Move members screen with everyone selected. Members can be split across trainers; the rest stay selected.
    - **When none are left** (or the trainer had none): "Remove Sana Qureshi?" confirms.
    - **Afterwards:** the trainer leaves the Trainers list and every trainer picker.
- **Members:** every member of the gym.
  - Search, plus filters with counts: All, Mine, In the gym, Review, and Invited when anyone is waiting to sign in.
  - Each row shows the last visit, or the station if the member is in the gym, the trainer when it isn't you, and flags (Review, Rebuilding, Help, On hold).
  - The member record shows:
    - live status, visits and workouts this week
    - the plan and the next Jod.ai update
    - the onboarding profile
    - the latest body scan with its change and the report files
    - recent workouts
    - help history
  - **Add member (27 Nov 2026).** Trainers, the owner and managers register new members here, from the icon button (user-plus) next to their photo in the Members header. Since 1 Dec it's a short flow of steps in big type with no boxes: **Name** (letter keyboard up), **Phone number** (+91, 10 digits, starting 6–9; number pad up), **Membership** (Start date and End date stacked, 1 / 3 / 6 / 12-month chips below; dates open the app's own calendar), and **Trainer** for the owner and managers. Thin glowing step segments sit in the header. Next and Add member stay off until the step has something in it; Add member checks every step (frames 57, 57b, 57c, 57a, 57d, 57e). A live membership pass that filled in as you went was sketched too; it's parked in the Feature Bank (section B). The number stays in the system until the member signs in or someone removes it; there's no expiry.
    - **Who becomes the trainer:** a trainer who adds a member becomes their trainer. The owner or a manager picks one (a Trainer field appears for them) and can change it later.
    - A number that already belongs to a member, or is already invited, is caught before saving ("Already a member · Arjun Reddy" with View).
    - The confirmation (big type, 1 Dec) shows the trainer with their photo, the membership length ("3 months · 92 days") with its start and end dates, and the number the member signs in with; Add another serves a queue at the desk.
    - The member then signs in with that number and a 6-digit code, which is the existing "new number with an invite → Invite & verify" path. Until then they sit at the top of Members as Invited, with who added them.
    - Tapping an invited row shows the phone, when and by whom it was added, the trainer and the membership dates. Edit fixes a typo or the dates; Remove deletes the invite.
  - **Membership (1 Dec 2026, frames 14i, 14j, 54c, 55c, 55d).**
    - **Lengths:** 1 / 3 / 6 / 12-month chips under the dates in Add member and in Renew. A length ends the day before the same date N months later (19 Nov + 3 months → 18 Feb); any other end date goes in the date field.
    - **Ending soon (7 days or fewer):** the member's Home shows a notice with the end date and "Renew at the front desk". Members gets Ending soon and Ended filters with counts; rows are tagged "Ends 22 Nov" or "Ended".
    - **Ended:** the member still signs in and sees history, progress and scans, but Start workout is off and Home says "Membership ended".
    - **Member record:** a Membership card (days left or when it ended, the term) with Renew. Renew opens a sheet with the length chips and a New end date; the new term starts the day after the current end, or today if it has ended. Trainers, the owner and managers can renew.
    - Frames 57–61.
  - **Attendance (27 Nov 2026).** The member record shows the November calendar of visits, the same one the member sees in Profile.
- **Owner & manager (27 Nov 2026, frames 62–68).** The owner or a manager signs in to the same trainer app and gets two tabs:
  - **Members:** every member, each row naming the trainer, with Add member (including the Trainer field). Filters: All, In the gym, Review, Invited (no Mine).
  - **Trainers:** every trainer with their member count and plans waiting for their review; a green dot means in the gym. A trainer opens to their stats and their members.
  - **The member record** adds a Trainer card with Change. The plan opens read-only, since approving stays with the trainer. The attendance calendar is there too.
  - Sample owner: Suresh Menon, Iron Temple's owner in the admin. Trainers: Ravi Kumar, Imran Khan, Sana Qureshi.

Not carried over from the Gym Companion trainer app: the Today queue, logging check-ins (attention coverage), and transfer or escalate on requests. They're recorded in the [Feature Bank](FEATURE-BANK.md).

## Desktop consoles for the gym (28–29 Dec)

The owner's and the trainer's sides of the GymJody trainer app, laid out for a laptop in the platform admin's style. Each is one self-contained file with a working prototype and reference screens, on the same sample data (Iron Temple Gym, Thu 19 Nov).

- **`App/Owner Console.html` (28 Dec):** Home (new), Members, Trainers and Equipment, which has its own page instead of a row in More, with Request equipment. As in the app, the owner has no Plans or Help.
- **`App/Trainer Console.html` (29 Dec):** Plans, Members, Messages, Equipment and Profile.
  - **The plan review is laid out for a laptop.** What needs the trainer and the whole plan (every set's weight, each exercise's swaps and safety tips) are one column, with the member's profile on top.
  - **Edit plan** (beside Approve plan, and Edit on each workout) opens a side panel with Jod.ai on the right, while the profile and the plan stay on the page. The trainer writes what should change, for the whole plan or one workout. Jod.ai rebuilds the plan and replies in the panel, and the changes show on the page.
  - **Jod.ai still builds every plan, weights included.** The trainer approves it or writes what should change.
  - **Help requests stay on the phone,** since a member calls a trainer to a station on the gym floor.

The mobile trainer and owner screens in `App/GymJody.html` are unchanged.

## Feature Bank

When a feature is cut or changed, usually after stakeholder feedback, it isn't thrown away:
- [FEATURE-BANK.md](FEATURE-BANK.md) records why it was built, why it changed, the rules and the rejected variants.
- `App/Feature Bank.html` keeps the screens and a working prototype of features that would otherwise be lost. The first entry is GymJody's sets & reps tracking.

## Platform admin

Our dev, IT and ops team's console for onboarding gyms, in two files:

- **`App/Platform Admin Pilot.html`, built now:**
  - **Sign in:** team email and a 6-digit code (no passwords), then the admin opens. No sidebar until signed in.
  - **Gyms:** two tabs. **Gyms** is the list of every gym, one row each, with filters and search (as before). **Brands** lists each brand once, with its branch count, members and owner; a row opens the brand page.
  - **Add a gym:** a 3-step wizard with Back / Next. Step 1, gym details: name, phone, email, full address (two lines, area, city, state, PIN) and the gym's Google Maps link. Coordinates are shown with "Open in Maps"; the member app uses them for its start check. Step 2, contacts: owner and point of contact (with a "Same as owner" option), each with a mobile and an optional alternate mobile, plus notes. Step 3, equipment (optional): the full list in one go, or **Do later**. The go-live date is set later on the gym's page.
  - **Brands and branches:** every gym is saved as **Brand + Branch**, from the first one. A single gym is a brand with one branch, so adding a second branch later never needs a fix-up.
    - Step 1 of Add a gym asks for the **Brand** (type to pick an existing brand, or a new name creates one; an exact name links to the existing brand) and the **Branch** (location; it copies Area / locality until edited).
    - Step 2: when adding to an existing brand, the owner is **Same as brand owner** by default. Untick it for a franchisee who owns that branch. For a new brand, the owner entered becomes the brand owner.
    - **Brand page:** the brand's branches with the same filters and search, **Add a gym** (the form opens with the brand filled in) and **Edit brand** (name and owner for every branch).
    - Each gym page has a Brand row that links to its brand page. One logo per brand.
    - Members belong to one home branch: their plan uses its equipment, and Start workout checks its location. Trainers belong to a branch.
  - **Gym setup:** 3 steps, all done by our team: gym details and logo, equipment, trainers. The gym opens to members on its go-live date once setup is done.
  - **Gym page back link (1 Dec, frame 11):** "‹ Gyms" above the title, or the brand's name when the gym was opened from its brand page.
  - **Issues & feedback (7 Dec, frames 15, 15a, 15b):** every Report a problem from members, trainers and owners in every gym, under Issues in the sidebar (open count). Status tabs, type chips, a gym filter and search; the list and the open report side by side: the text, screenshot, who and where from (Call, open the gym), device, a status switch (Open / In progress / Resolved), team notes and the activity log. The reporter isn't told anything in the app.
  - **Exercises (7 Dec, frames 16, 16a–16e):** one exercise library for every gym, under Exercises in the sidebar. A table of every exercise: its video (a tile with play when linked, or a dashed Add tile), name, muscle groups and equipment (the first, then +N), and Edit; the whole row opens Edit. All / No video chips, Muscle group and Equipment selects, search. Add / Edit exercise: Name, Muscle groups (the 14 from New equipment; the first picked is the main one), Equipment from the catalog (it needs all of it) or No equipment, and a Video link, optional, with Open. **Deviation from the first version (7 Dec):** no upload and no YouTube / Vimeo; videos will come from a library or API we buy, so the admin only stores a link (the Link / Upload version is Feature Bank #44). Delete is inside Edit and asks first, with the number of current plans that use the exercise. The video is what How to plays in the member app; Jod.ai only picks exercises whose equipment the gym has.
  - **A gym's Exercises tab (8 Dec, frame 11i):** on the gym page, after Equipment. It fills itself: every library exercise whose equipment the gym has **all** of, plus every no-equipment exercise. Add Dumbbells and Goblet Squat and Dumbbell Lunge appear; add an Adjustable bench too and Dumbbell Shoulder Press joins; remove one and the exercises that need it leave. Read only, with Muscle group and Equipment selects and search; the count with "N without a video". Adding equipment says what it unlocked ("1 item added · 2 new exercises"). Nobody maps exercises to equipment per gym: an exercise's equipment is set once in the library, matched by catalog item, so a fix reaches every gym. Open: what the developer meant by mapping from this tab (see CLAUDE.md).
  - **Trainer profile details (8 Dec, frames 11d, 11f, 11g, 11h):** the Trainers tab shows each trainer's degree, certificates (the count opens the list), experience and the month they joined the gym; the trainers pop-up asks them per row (all optional), with a small editor for certificates. It's what members see on the trainer's profile; the owner enters the same in the app (Add trainer, or Edit on the trainer page).
  - **Gym page in tabs (7 Dec, frames 11, 11a, 11c, 11d, 11e, 12):** Overview · Members · Equipment · Trainers · Details under the header (Exercises joined after Equipment on 8 Dec, frame 11i). Overview: setup and going live (setting up), or counts that open their tab, the setup rows and contacts (live). Members: every member in a table (trainer, membership, signed in, last visit) with filters and search, read only. Equipment: the equipment page as a tab. Trainers: a table with members each and Edit trainers. Details: Gym, Contacts and More details, each with Edit. The After pilot block left the page. A gym goes live only when logo, equipment and trainers are in, and a live gym can't drop its last machine or trainer.
  - **Add a gym, more details (7 Dec, frames 06b, 08):** step 1 asks Short name, Gym type, Days open, Hours, Break (optional), Website and Instagram (optional); step 2 asks the Manager (or Same as owner), which replaced Point of contact (merged 7 Dec): the brand page's Manager column uses it.
  - **Gym page header and equipment file (2 Dec, frames 11, 11a, 11b):** the status (Live / Setting up) sits beside the gym's name; the top right has View (file icon). Call contact was removed on 7 Dec: our team works on laptops, so the numbers are shown as text on Overview → Contacts and Details instead. View opens the gym's equipment as a Markdown file in a pop-up with Copy and Download, for the dev team. Cards are Setup and Details.
  - **Gym page rows (1 Dec, frame 11):** the setup rows (Gym details & logo, Equipment, Trainers) and a live gym's rows open their flow from anywhere on the row, with a hover tint, not only from the button.
  - **Equipment:** the gym page's Equipment tab (a standalone page until 7 Dec). Its row on the gym page says **Add equipment** while the gym has none and **Edit** once it has some. Changed on 30 Nov 2026 (frames 10, 10a, 12, 13, 13a, 13b, 13c) and redesigned on 1 Dec (frames 12, 12a, 12b):
    - **The Equipment page (1 Dec):** full width and read first; it no longer reuses the wizard's editor. Each row shows a 64px photo thumb (+N), name, type, qty, weights and a new **Description** (optional; 2 lines, then …), with **Edit** on the right. Edit turns that row into fields with three icon buttons, Remove (bin), Cancel (✕) and Save (✓), each with a tooltip (Enter saves, Esc cancels); Remove only appears while editing. One row is open at a time: a click outside it closes it, and if it has changes, "Save changes?" offers Discard / Save / Keep editing first, then the click goes ahead (frame 12b). The page saves as you go, with no Save at the bottom; Remove takes effect at once, with Undo in the toast. Add equipment sits top right, and the title carries the count and "N without a photo". Add a gym's step 3 keeps its table with fields in every row.
    - **No equipment yet** (a new gym at step 3, or a gym that skipped it): the whole equipment catalog shows in the card, grouped by type with counts. The search filters that list as you type; there's no dropdown. Tick items, then **Add N items**.
    - **With equipment:** the table, with **Add equipment** opening the same list in a pop-up. Items already in the gym show "Added". New items go to the **top** of the table.
    - **New equipment** (not in the catalog), from the pop-up, the card, or "Add "…" as new equipment" when a search has no exact match. The form:
      - Name: required, must be new
      - Form cues: a list, optional
      - Primary muscles: one or more
      - AI description: a paragraph, optional

      It joins the global catalog for every gym, listed first under New and ticked, ready to add. Its type starts as Other.
    - **Removed (30 Nov):** the Bars & plates card and Paste a list (Feature Bank #18, #19), and the bulk Upload photos button.
    - **Card header:** "Equipment" with the item count, and "N without a photo" under it (hidden when every item has one). The count used to sit in a row under the table.
    - **Photos (optional), up to 3 per machine,** added on the machine's row. With none, the camera opens the file picker (several files at once; anything past 3 is skipped with a note). With photos, the thumb shows the first one and +N, and opens Photos (13c): 3 slots, × removes, an empty slot adds. No bulk upload: photos taken on a phone can't be matched to machines by file name.
    - **The list is part of the card,** like the equipment table: rows edge to edge with dividers and no inner box.
    - **Same scrolling on every step (user, 30 Nov):** in Add a gym and Edit gym, the title, the step indicator and the footer never move; only the form scrolls between them.
    - **Only the list scrolls:** the page stays put and the Equipment card fits the screen. The list (or, once equipment is added, the table) scrolls inside the card. The card's header, the search with "N selected · Add N items", and Back / Do later / Create gym (or Cancel / Save equipment) never move.
  - **Account and log out (1 Dec 2026, frames 03a, 03b, 06a):** the profile row at the bottom of the sidebar opens a menu with the signed-in email and Log out (red text). Log out asks first in a centred pop-up ("Log out?", "Signed in as …", Cancel / Log out as two equal buttons). Every admin button has hover, pressed and keyboard-focus states. If Add a gym, Edit gym or the Equipment page has unsaved changes, the pop-up says what isn't saved and offers Keep editing / Discard and log out. Afterwards the sign-in screen opens with the same email filled in. The prototype runs the whole loop (sign-in, code, back to Gyms).
  - **Locked page:** an example of how later features appear.
- **`App/Platform Admin.html`, after the pilot:** gym pipeline, a detailed onboarding wizard (legal and tax details, plans, agreements), and provisioning. Kept as a reference.

Features that come after the pilot (leads, plans and billing, legal and tax details, agreement tracking, usage, support access, ops team) appear in the pilot file **locked** with an "After pilot" label. It's an internal tool, so showing them is fine, and unlocking one later is a state change rather than a redesign. Pricing stays out until PRD decision D-01 is signed off.

It uses the neutral Gym Companion brand and never shows member health data.

### Developer handoff

Open `App/Platform Admin Pilot.html` in a browser. It's one self-contained file with no build step.

1. **Working prototype** (top): click through the real flow: gym list, the Add a gym wizard with validation, Gym setup, equipment, trainers. **Fill sample data**, **Reset** and **Check required fields** sit above it. Check required fields is off by default, so Next and Save never stop at an empty or badly formatted field while you click through. Turn it on to see the validation.
2. **Developer rules**: every component state (default, hover, focus, filled, error, disabled; checked; selected), behaviour, validation messages and tokens with exact values.
3. **Reference screens**: static frames OPS-01 to OPS-05.

The equipment catalog behind the search is supplied by engineering: name, type, default weights and search aliases per item. The prototype uses a small sample.

## Design system

All colours are CSS custom properties, so a theme is one class swap (`.theme-dark` / `.theme-light` on `<body>`).

| Token | Dark | Light |
|-------|------|-------|
| Background | `#121212` | `#F5F5F7` |
| Card | `#1E1E1E` / `#242424` | `#FFFFFF` |
| Accent | `#D7F45B` lime | `#FF6B35` orange |
| Status | green `#3DDC84` · orange `#FF9F43` · red `#FF5A5F` | same |

Type is Plus Jakarta Sans (since 31 Dec; it was Inter, which the websites and desktop consoles still use). Cards use a 24px radius, icon buttons are 44px circles, pills are fully rounded, icons are inline Lucide-style SVG at a 1.75 stroke, and spacing follows an 8pt grid. Exercise visuals are SVG body figures with the target muscles highlighted. There are no external images.

## Per-gym branding

Every gym gets its own branded app. The gym name, city, logo and accent colours live in one object at the top of the script:

```js
const BRAND = {
  name: 'Iron Temple Gym',
  short: 'Iron Temple',
  city: 'Hyderabad',
  accent: { dark: '#D7F45B', darkInk: '#121212', light: '#FF6B35', lightInk: '#FFFFFF' },
  logo: (s) => `<svg …>…</svg>`
};
```

Change these values and every gym-facing screen updates, including the trainer app and owner console.

## Code structure

Everything is in one file: inline CSS, then inline JS.

| Part | What it holds |
|------|---------------|
| `BRAND` | Gym name, logo, accent colours |
| `ME`, `COACH`, `EX`, `SWAPS`, `TRAINERS`, `EQUIP`, … | Sample data, consistent across all three surfaces |
| `ICONS` / `icon()` | Inline SVG icon set |
| `bodyFig()` | Front and back body figure with muscle highlighting and crops |
| `C` | Shared components: phone frame, tab bars, set row, sheet, selection card, timeline, plate diagram, … |
| `S` | Member screens. Each is a function of state returning `{ body, fixed, pb }` |
| `T` | Trainer app screens, same contract |
| `D` | Owner console pages. Each returns a full desktop frame |
| `FRAMES` | What appears on the canvas: `[id, label, PRD id, state, hint, scrollTo]` |
| `A` | Prototype actions (`checkinQr`, `saveLog`, `callCoach`, `trnResolveOpen`, `trnApprove`, …) |

### Adding a screen

1. Write `S.myScreen = (s) => ({ body: '…', fixed: '…' })` (or `T.` for the trainer app). `body` scrolls, `fixed` holds floating layers like CTAs, the tab bar and sheets.
2. Route to it in `build()` if it should be reachable in the prototype.
3. Add a line to `FRAMES`:
   ```js
   ['44', 'My new screen', 'MEM-xx', ph({ route:'myScreen' })]
   ```

## Repository layout

```
App/
  Gym Companion.html        # member app, trainer app, owner console (self-contained)
  GymJody.html             # beginner member app + trainer app: no logging, cardio-only timer, Jod.ai plans the trainer approves (self-contained)
  Platform Admin Pilot.html # our team's console, pilot version we build now (self-contained)
  Platform Admin.html       # our team's console, full version for after the pilot (self-contained)
  Owner Console.html        # the owner app on desktop: Home, members, trainers, equipment (self-contained)
  Trainer Console.html      # the trainer app on desktop: plans with the review laid out for a laptop, members, messages (self-contained)
  Feature Bank.html         # parked features: screens and working prototype, kept for later (self-contained)
CASE-STUDY.md               # source pack for a UX case study, report or portfolio piece: problem, decisions and reasons, features, gaps to fill
research/                   # research log: one dated findings file per study (written with the ux-research skill in .claude/skills/)
CLAUDE.md                   # shared context: decisions, working rules, open questions, plans (read first)
FEATURE-BANK.md             # every feature we cut or changed, with the reasoning and where its screens live
README.md
ROADMAP.md                  # prioritised list of future features
Roadmap Presentation.html   # the roadmap as a slide deck
```

## What's next

See [ROADMAP.md](ROADMAP.md) for future features. Note that the PRD's pilot scope leaves out several roadmap items (nutrition, gamification, payments, WhatsApp), so those aren't in this mockup.
