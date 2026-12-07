# CLAUDE.md: shared context for this repo

We work on this repo from different Claude accounts, so nothing carries over between sessions except what is written here. Read this file and `README.md` before changing anything.

**Keep it current.** When the user makes a product decision, settles an open question or plans a feature, update this file in the same turn. Add the date and the reason. Add new features and decisions to `CASE-STUDY.md` too.

---

## 1. What this repo is

HTML mockups and prototypes for a B2B gym platform for independent gyms in India. An AI builds each member's workout plan from the gym's equipment, a trainer approves it, and the member follows it on the gym floor with a trainer on call. Devpixel builds it; the user is the product designer and owns v1 product decisions.

| File | What it is | Status |
|---|---|---|
| `App/Gym Jodi.html` | Beginner member app plus its trainer app: 163 frames (102 member, 61 trainer app incl. 18 owner/manager) and one prototype phone that switches between them | **Current app.** Most work happens here |
| `App/Platform Admin Pilot.html` | Our team's console for onboarding gyms: prototype, developer rules, 25 frames | **Build now** (pilot) |
| `App/Platform Admin.html` | Full admin for after the pilot | Reference only |
| `App/Gym Companion.html` | Earlier member, trainer and owner app, built to the PRD | Previous version (Exploration in Figma) |
| `research/` + `.claude/skills/ux-research/` | Research log (one dated findings file per study) and the skill that writes it: market and competitor research, plans for interviews, surveys and prototype tests, and synthesis of notes the team brings back | Add to it whenever research is run (added 30 Nov). Findings recommend; the user decides |
| `CASE-STUDY.md` | Source pack for a UX case study, report or portfolio piece: the problem, people, process, timeline, every key decision against the brief, feature inventory, states audit, cuts, outcomes and gaps to fill before publishing | Update it when a feature or decision lands (added 30 Nov at the user's request) |
| `FEATURE-BANK.md` + `App/Feature Bank.html` | Features we built and then cut or changed: the reasoning, plus screens and a working prototype. Sections: A sets & reps tracking, B live membership pass, C earlier Add member versions, D health check with Recent / Long-term (C and D are screenshots in `App/feature-bank/`), E edit exercise order and Do later (designed there, not in the app; own prototype), F per-exercise changes in plan review (screenshot), G Body values typed in the tiles, with a small cm / ft switch (screenshot) | Add to it whenever a feature is cut (§2, rule 10) |
| `Tech Primer.html` | The software, backend and process behind the whole app, written for the user as project lead (1 Dec). A local learning page, not part of the product | Reference |
| `ROADMAP.md`, `Roadmap Presentation.html` | Feature roadmap from 19 Nov 2026 (P0–P2) | Older than the PRD; see §6 |

**Figma:** file `Ymy4LJVsha2qGaSKvsyq3D` ("Gym"), described in §8.

**Sample data** is the same everywhere: member Arjun Reddy, Coach Ravi Kumar, Iron Temple Gym, Banjara Hills, Hyderabad, Thu 19 Nov. The admin user is Nikhil.

### Gym Companion vs Gym Jodi: different rules

- **Gym Companion** follows the manager's PRD (*Gym Companion PRD v1.0*, a PDF from the Director of Engineering, 23 Nov 2026; not in the repo):
  - the trainer sets every weight
  - swaps wait for trainer approval
  - progress photos
  - the old red #FF5A5F
- **Gym Jodi** follows the user's later decisions (§3). **Jod.ai builds the plan, including every set, rep and weight; the trainer only approves it.**
  - Never write that the trainer sets weights in Jodi. Getting this wrong made the user angry (25 Nov 2026).
- Gym Companion has **not** been updated to match Jodi. Ask before porting anything across.

---

## 2. How to work with the user

These rules came from corrections. Breaking one costs a round trip and the user's trust.

1. **Discussion is not a build request.** If the user is asking, thinking aloud or says "just discussing", answer and recommend; don't edit files.
2. **No silent removals.** Never remove or move an existing feature as part of a larger change. Ask a separate, plain question ("Remove X?" / "Move X to Y?") and wait for a yes. When unsure, leave it where it is.
   - Example: How to and Swap were once moved into a ••• menu as one item of a "cleanup" list. The user was angry.
3. **Practical v1 beats the PRD.** The PRD is the manager's starting point. For each rule, ask:
   - Who does this step in real life?
   - Is it needed?
   - What happens if it's left half done?

   Cut steps that add nothing; keep the safety intent (pain holds, honest help status). When we deviate from the PRD, write it in `README.md` so the Director of Engineering sees it.
4. **Terse UI copy.** Screens show labels, data and actions only.
   - No sentences explaining rules.
   - No "we" or "our team".
   - No PRD references on screen.
   - No obvious qualifiers (e.g. "Optional · self-reported" was replaced by a **Log weight** button).

   Page titles are nouns and buttons are verbs. Rationale goes in README or frame hints, never on screen.
5. **Plain facts, not targets.** Show counts and dates ("3 · 2 live, 1 setting up"), not program goals ("3 of 3 · target reached", "Day 11 of 45").
   - Design every list and summary for **4, 40 and 400 rows**. Summary boxes never name individual items. A cell that holds several items shows the first, then +N.
6. **Keep rich visuals.** If a graphic breaks a rule, feed it honest data rather than deleting it.
   - Example: the muscle rings now show the share of today's sets.
7. **Self-review before replying.** Screenshot every affected frame in both themes and check:
   - alignment and spacing
   - consistent casing ("optional" is lowercase)
   - meaningless fields
   - real-world logic

   Fix everything in the same turn. A user's example ("like the weight scale") is inspiration, not a spec to clone.
8. **Summaries name the experience changes** (e.g. "onboarding now has the DEXA upload step"), not internal refactors.
9. **Git:** commit or push only when asked. Use descriptive messages. Work on `main`.
10. **Never trash a feature.** Features often get cut or changed after stakeholder feedback. When that happens:
    - Record it in `FEATURE-BANK.md`: what it is, why we built it, who changed it and why, the thinking and rules, rejected variants, and what to decide before bringing it back.
    - Keep its screens. Add a section to `App/Feature Bank.html` (prototype included), or link to where they already live.
    - In Figma, move its screens to Exploration.
    - Do this before removing anything from the live file.
11. **A brief to share means a short message.** When the user asks for a brief for Slack or for developers, write a short paragraph or a few bullets in the reply, ready to paste. Don't create a doc or a page (30 Nov: "Not doc, I said small brief, a small paragraph or a set of bullet points to share on Slack").
12. **Explanations stay in the chat.** When the user wants to learn or understand something, explain it in the reply so they can ask follow-ups. Don't publish an artifact or page unless they ask for one (1 Dec: "Why do you keep making artifacts? I wanted just an explanation here itself so I can ask doubts").
13. **Put things exactly where the user says.** "In the Feature Bank" means `App/Feature Bank.html` (a section with screens and a prototype) plus `FEATURE-BANK.md`, not the live app. When the user splits options ("this one in the Feature Bank, that one in Jodi"), don't merge them; if a message is ambiguous, ask (1 Dec: the live membership pass went into the app instead of the Feature Bank).

---

## 3. Gym Jodi: decisions and why

`README.md` → "Gym Jodi" lists what the screens do. This section adds who decided what, and why.

- **Who it's for:** beginners. Strip anything that doesn't help them.
- **Plan ownership (25 Nov):**
  - Jod.ai builds the plan on day one and restructures it every 4 weeks from progress and feedback.
  - The trainer approves each version.
  - Members never type weights or reps. Weights can differ per set.
- **Sets:** the screen shows the current set large and lists every set.
  - Tap a set to mark it done. Undo is an explicit, small grey button; tapping a done set never toggles it (the user called toggling "broken").
  - The current set has a green tint, with no badge or border.
- **Couldn't complete** (never "Fewer reps") opens a sheet with exactly these items:
  - "Set N · Exercise", the weight and the plan
  - an Apple-style number scroller: the lens is large, neighbours fade, it starts at plan − 1, and 0 means not done
  - Save
- **Rejected for the Couldn't complete sheet:**
  - a number grid
  - a copy of the onboarding ruler
  - a live "next set" preview
  - a red pain link ("looks horrible")
- **Where pain is reported:** the ••• menu (Report pain) and the Trainer sheet.
- **Adjustment rule today:**
  - missed by 1–2 reps → keep the weight
  - missed by 3 or more, or 0 reps → the remaining sets are about 10% lighter (1 kg steps up to 10 kg, 2.5 kg above)
  - The whole sets & reps feature is parked (§4).
- **Feedback:** Too easy / Just right / Hard. It's asked only after an exercise is fully completed. If any set was short, or cardio stopped early, the app moves straight on.
- **Rep colours:**
  - orange for short reps ("32/36")
  - green for full reps ("36/36"), so there's something to chase
  - weights and feelings stay neutral
- **Red is for pain only:** #E5534B dark, #CF222E light, used as an accent. Hold boxes are neutral cards with a red icon. The user disliked the old pink-red and the "too red" pain screens. "Cancel request" on the help sheet was red and is now grey (30 Nov). **Log out stays red (user, 30 Nov)**: it's the exception, along with the account-level destructive actions next to it (Delete account, Remove trainer).
- **Exercise card action row:** How to · Swap · Trainer.
  - Trainer is the accent item with a ripple and shows the live request status.
  - There's no floating button; it crowded the ••• button.
  - Report pain and Finish workout are in the ••• menu. The user wants to rethink both (§5).
- **Timers:** no rest timer ("pointless") and no running workout clock. The only timer is the countdown on cardio exercises.
- **Instant swaps (25 Nov):** trainer approval per swap was "impractical and time wasting".
  - The alternatives and their weights are approved with the plan.
  - "Back to …" restores the original.
  - Swaps lock once a set is done or the cardio timer starts.
- **Start workout checks location; there's no QR check-in:**
  - The gym's location comes from a Google Maps link in the admin.
  - The phone is checked once, at Start workout, against a 100 m radius. There's no background tracking.
  - Outside the radius, the app asks "Are you at [gym]?":
    - Yes counts the visit and logs a location mismatch.
    - No means it isn't a visit, and trainer help is hidden.
- **Body scans instead of photos (25 Nov):** photos were a privacy problem, since even our team could see them.
  - Members upload a DEXA or InBody report as a PDF or photo.
  - The file is kept encrypted and visible only to the member and their trainer.
  - Documents are fine; only body photos were the concern.
- **Onboarding has 4 steps** (3 until 2 Dec, when the warning signs became their own step). **Step bars like Add member (user, 2 Dec):** "the bar on the top, don't you think we should follow the same style as the add member form? the top bars and animation." The header has four thin glowing segments between the back button and "1/4" (done solid, current glowing, future dim); a done segment can be tapped to go back to that step; Building your plan shows all four done. The current segment sweeps in from the left when the step changes, in onboarding, Add member and Add trainer alike (a re-render on the same step doesn't replay it). The old single grey bar (which still divided by 3) is gone. **The step header stays on screen (user, 2 Dec: "the top section should be sticky to the top, what's the point of the bars if it's not visible to the user all the time"):** sticky like Home's header, covering the status bar area; clear at rest, frosted with a hairline once content scrolls under it. Same in Add member and Add trainer.
  1. Body: one screen with Upload body scan, then **Gender** (Male / Female tiles, required: Continue asks "Pick male or female"; user, 3 Dec: "the onboarding flow needs to have male female option"), Height & weight, and optional Body composition. **Height and weight picker (user, 4 Dec):** "male female randomly placed above the scanning button … the ft cm thing is so small, how can someone possibly tap those toggle buttons … input is also so condensed … a scroll selection pop-up on the modal sheet, top right corner have the toggle for the units, weight and height both same logic, vertical scroll." Gender now sits with Height & weight, below the scan (it was alone at the top). Height and Weight are 80px tiles (value 22/700) that open a sheet: the title on the left, a **cm / ft** or **kg / lb** switch at the top right (the same setting as Settings → Units), a vertical wheel with the selected row on a lens (Height: cm 120–230, or feet 4–7 and inches; Weight: whole number, a fixed point, then the decimal, kg 30–200 or lb 66–440) and Save. Empty tiles say Select; the wheel starts at the saved value or 170 cm / 70 kg (158 / 58 for Female). Kept in cm and kg. **Body composition too (user, 4 Dec: "do same for the fields below like lean mass bf etc"):** Body fat (%, 3–60, no unit switch), Lean mass, Fat mass and Visceral fat (two decimals) open the same sheet; every mass follows the kg / lb setting, so the screen never mixes units. Since composition is optional, a value that's set gets **Clear** beside Save. The typed tiles and the in-tile switch are `FEATURE-BANK.md` #32 (Feature Bank G). Frames 07, 08, 08a (height in ft), 08b (weight), 08c (body fat), 08d (visceral fat with Clear). The user called separate scan and manual screens pointless. The trainer sees Gender on plan review and the member record. Only the two options the user named; see Open questions.
  2. Goal & schedule: goal, experience, days per week, session length, and diet as one tap (Veg / Eggetarian / Non-veg / Vegan). **One answer style (user, 4 Dec):** "use better words for training so far, and even the option names are not good. Time per session also, 20 option doesn't feel common, and 4 buttons stuck together is not looking good. On that page all questions have different format of answering, it looks so random." Asked with two layouts; the user picked **tiles + wheel tiles**: Main goal, **Gym experience** (was Training so far: None yet · Under 3 months · 3–12 months · Over a year; was New / Some / Experienced, and None yet is new) and Diet are 2-column tiles with a check ring (Your health's style; the goal emoji are gone); **Schedule** is Days per week and Time per session, which open the scroll wheel (1–7, with day / days following the value; 15–180 min in 5-min steps). They were two value tiles side by side like Height & weight; **stacked the same day (user: "put the schedule options vertically")** as two 48px rows in the tile style, label left, value and a chevron right. The days dropdown and the 20 / 30 / 45 / 60 / Custom tiles are gone (`FEATURE-BANK.md` #34). The trainer sees experience as the duration ("Under 3 months"). **Nothing pre-selected (user, 4 Dec: "schedule shouldn't have the inputs pre-selected, even though they are optional, we can't assume stuff"):** Schedule starts as two empty rows (Select), labelled optional; I applied the same rule to Main goal and Gym experience (they were pre-picked as Lose weight and Under 3 months), which Continue now asks for ("Pick your main goal", "Pick your gym experience"). The wheels start at 3 days / 45 min only as a starting point. Arjun's own answers live in `ME` for the trainer side. Frames 09, 09a (days wheel), 09b (time wheel).
  3. Your health: medical conditions and injuries.
  4. **Before you start** (split from Your health on 2 Dec as During exercise: "the last question should be a separate step"; renamed 3 Dec). The user (3 Dec): "the 4 step in onboarding isn't really adding much value", and asked for "a field to ask if there is anything that your coach needs to know … a text field". Asked: keep the step and add the note to it (the alternatives were merging it back into Your health or removing the warning signs). Then **"Anything your coach should know?"** (optional, a box, placeholder "Night shifts, an old surgery …") under the warning signs. **Warning signs removed, consent added (user, 4 Dec):** "During exercise, do you ever get any of these? I told you to remove this" (the user had meant the 3 Dec "isn't adding much value" as removal). Asked where the note goes; the user: "I wanted to add a consent check like you are aware this info will be shared with our AI and trainers … keep it here. My only issue is if the user has medical issues or injury the step will have too much scroll" (so the note doesn't move into Your health). Step 4 now: the note, then **"Share my health answers with Jod.ai and Coach Ravi"** as a plain checkbox line (a 22px rounded square, accent with a check when ticked; it was a tile with a ring until the user said it "looks like an input box that is filled", 4 Dec); **Build my plan stays off until it's ticked** (a tap anyway says "Tick to share your health answers"). The warning-sign question is `FEATURE-BANK.md` #35. Onboarding stays at 4 steps. **One consent (user, 4 Dec: "yeah that works too"):** I recommended keeping the note and the check on step 4 (not moving the note to Your health, not a step of its own) and removing the duplicate **Fitness assessment** line from the consent screen before step 1, which now has Terms & privacy and Location only (frame 05; `FEATURE-BANK.md` #38). Privacy & consent keeps the record as **Health answers** ("Required · shared with Jod.ai and Coach Ravi · agreed 12 Aug"). Build my plan is on this step. The trainer sees the note as "Note from Arjun" (quoted) on plan review and the member record, and nothing when it's blank. Frames 10c, 10d.
     - **Rebuilt (user, 1 Dec):** first "improve the wording and refine the questions … chronic injury or temporary … ask do you have medical condition, if yes give options asthma, diabetes, low BP, high BP etc.", then, after my first pass: "the screens you made are really bad … body parts listed randomly, arranged poorly … what about a body part we don't mention? … how are you feeling today is weird in onboarding, it's about the whole health of the user … word it better". Now **Your health** ("Only you and Coach Ravi see these answers") with three cards: **Any medical conditions?** No / Yes (Yes opens groups: Heart & breathing · Hormones & metabolism · Other, with Something else to type), **Any injuries or pain?** No / Yes (areas head to toe: Upper body · Back & hips · Legs, plus Somewhere else to type; each picked area was **Recent / Long-term** until 2 Dec), **During exercise, do you ever get any of these?** (chest pain or tightness, dizziness or fainting, unusual breathlessness, racing or irregular heartbeat, None of these; any of them holds the plan: "Coach Ravi talks to you before your first workout. Check with a doctor before you start training."). Today's pain and soreness are asked only in the pre-workout check ("How's your body today?"); the onboarding "How do you feel today?" question and its amber Stiff or sore option are gone (`FEATURE-BANK.md` #25). The trainer's plan review and member record list everything ("Shoulder, Knee, Asthma"). Wording elsewhere in onboarding: consent, Building your plan and Plan in review say "health answers" instead of "limits". Frames 10, 10a, 10b, 10c.
     - **Recent / Long-term taken out (user, 2 Dec):** "too much complexity … remove the long term short term for now. Add the current flows to the feature bank." The 1 Dec flow is in `App/Feature Bank.html` section D and `FEATURE-BANK.md` #27 (screens plus the removed code, since it was never committed). The trainer now sees the areas as picked ("Shoulder, Knee, Left heel"); the plan check reads "Shoulder injury or pain". Ask before simplifying anything else in the health check.
     - **Rebuilt in the onboarding's own style (user, 2 Dec):** "the onboarding questionnaire is a mess, why are you categorising the options, also the buttons are so small … it makes it look like only legs has the somewhere else option … the whole style looks like it's from another app; the previous onboarding is aligned with our brand style." Now built from Goal & schedule's pieces: grey question labels (`.qlabel`), No / Yes as two tiles, then "Which ones?" / "Where?" with one flat list of two-column tiles each (conditions; areas head to toe), multi-select shown by the accent border and tint plus a check, Other last (spanning the row when it's on its own; it said Somewhere else / Something else until 7 Dec), the typed field under it. No cards, no groups, no pill chips. Warning signs during exercise and the plan hold are unchanged. The grouped card version is in the Feature Bank section D screenshot (`FEATURE-BANK.md` #28).
     - **"Other", and the trainer sees answers by category (user, 7 Dec):** "we don't have categorising for the somewhere else in injury, medical issue, and wherever we take a text input from the user it should be shown accordingly in the plan review … somewhere else and stuff like that sounds too casual, 'other' is a much better choice." The last tile in both lists (and the Other outcome when a trainer resolves spotting or equipment) is now **Other**. Plan review and the member record show two rows instead of one Health check line: **Medical conditions** and **Injuries or pain**, each with its answers on a line under the label ("Asthma, Other: “Migraine”"; "Shoulder, Knee, Other: “Left heel”"; "None"). What the member typed under Other is **not** in the list (user, 7 Dec: "the other should look exactly like Notes, title and below it the text the user put explaining their issue"): inside its category, under the picked items, a small title (**Other condition** / **Other injury or pain**) and the member's words quoted below, styled like Note from Arjun. Other with nothing typed stays in the list as "Other". **Quoted text is 15px** (body size; it was 13, "too small"), in the note, the Other blocks and the trainer's quoted instructions. Example (user, 7 Dec, `HC_EX`): Shoulder, Knee and Other “Had a hernia before”; Asthma and Other “Kidney stone last year”; a note. Frames 10e and 10f (the member's side, top and scrolled) and 44c (the trainer's plan review). The Checks line counts them ("2 conditions · 3 injury or pain areas · note from Arjun"). The coach note stays as "Note from Arjun".
     - **Questions larger, tiles sleeker, split in two (user, 2 Dec):** "question font size … it's too small; the option buttons can be made sleek and modern; overall I like it; the last question should be a separate step." Questions are 17/600 in the main text colour (`.onb-q`; they were the 13px grey `.qlabel`), and Body and Goal & schedule use the same style for their labels (user, 2 Dec: "yes match them"), with "optional" as a small grey note on the right. Other screens keep `.qlabel`. Tiles are 48px, 1px border, 15/500, with a check ring on the right that fills with the accent when picked (multi-select), matching the ring on the warning-sign rows. Your health ends with Continue; step 4 is During exercise. Frames 10–10b (step 3), 10c (step 4 with a warning sign picked), 11 (onb index 6).
- **Sign in (26 Nov):** phone number (+91) → 6-digit code. Three outcomes:
  - a new number with an invite → Invite & verify
  - a member's number → Home
  - an unknown number → "This number isn't linked to a gym"
  - **Invites don't expire (user, 27 Nov):** "No need to expire it and their number is in the system once the manager or trainer puts it." Frame 06 (Invite expired) was removed; the invite shows "Added by Coach Ravi". Recorded in `FEATURE-BANK.md` #16.
- **Client list (4 Dec).** The user brought a numbered list (Exercises and AI plan 4–7, Member view 11–20; 15 "Your plan is being built" already existed) and answered four questions. Built:
  - **4 Supervised tag** on the exercise screen too (it was only in the workout list): an orange **Supervised** tag with who watches ("Ravi watches your first set"). Frame 22b.
  - **5 Safety tips** per exercise (`SAFETY`, e.g. "Keep the safety catches on"): the first sits under the station line with a shield and +N, and opens How to, which lists them all under **Safety**. The content needs the coach / physio review; where they're entered (a catalog field in the admin?) is open.
  - **6 Health answers to Jod.ai:** the plan review's Checks start with "Built with the health answers" (the conditions, injuries and the member's note). The data contract is in README.
  - **7 No silent skip:** a condition on the hold list means Jod.ai doesn't build a plan (`planStatus:'hold'`, v0). It was a warning sign during exercise until 4 Dec, when that question was removed; the prototype's hold list is now **Heart condition** only (`HOLD_CONDS`, needs the coach / physio review). The member sees **No plan yet** with the hold card and a Trainer check step (12a). The trainer's Plans list puts the row first with a red **No plan** tag ("No plan · heart condition"); Members shows the same tag. Opening it (44b) shows "Jod.ai didn't build a plan", the reasons (Heart condition · Health check), the member card, and **Advise a doctor** (stays held, noted) / **Clear to train** (Jod.ai builds v1 in about 2.6 s, then normal review). Sample: Vivek Menon.
  - **11 Height in cm or ft:** first a small cm / ft switch in the Height tile; the same day it became the picker sheet with the unit switch at the top right, for weight too (see step 1 above; 08a, 08b).
  - **12 Days per week, 1–7:** first a dropdown (user picked it over weekday chips and 1–7 tiles), the same day a value tile that opens the scroll wheel (see step 2 above). The 2 / 3 / 4 / 5 tiles are `FEATURE-BANK.md` #31, the dropdown #34 (09a).
  - **13 Session length up to 180 min:** first 20 / 30 / 45 / 60 plus Custom (a minutes scroller, 15–180 in 5-min steps; user: "increase limit to 180"); since 4 Dec only the scroll wheel, 15–180 min, opened from the Time per session tile (see step 2 above; 09b).
  - **16 Mark all done** (user picked "mark every set done"): in the workout list during a workout (beside Resume) and in the ••• menu; asks once ("Mark all done? · 6 of 7 left"), counts every set left as done, keeps holds on hold, goes to the summary. Finish workout (finish early) is unchanged (20a, 30e).
  - **17–18 Do later and Edit order** moved from the Feature Bank into the app as drawn (E): Edit order beside Approved on the workout list and in the ••• menu (drag by the handle; done, in progress and warm-up locked; **Reset** top right, in place of the old link under the list (user, 4 Dec), grey until the order differs from the plan); Do later first in the ••• menu (to the end of today's list, next one opens, Undo 5 s; off once a set is done, for the warm-up and the last one). The workout follows today's order everywhere (Exercise N of 7, segments, Up next, mini bar). Frames 20a, 20b, 30b, 30d.
  - **19 Missed day** (user picked "do the missed one next"): the next visit does the missed workout, even on a rest day, with a **Missed Thu** tag and Start; every workout after it moves back one session (`sessionOf`, `owedOn`). Sample history now fits the rule: Thu 12 (Full Body A) was missed and Sat 14 did it, so Mon 9 is Full Body B. The prototype runs on Thu 19; frames 14m (rest-day visit) and 14n (next workout day) show it.
  - **20 Report a problem** in Settings, before Log out: first Problem / Feedback, now an issue-type dropdown (see Settings below), a description, an optional screenshot, Send (38k, 38l).
- **Before launch:** a certified coach or physio must review every rule table. Devpixel has no fitness staff.
- **Soreness is amber (user, 30 Nov; onboarding option removed 1 Dec, see the health check rebuild):** "Some stiffness or muscle soreness" on the health check uses the warning colour (`--orange`, #FF9F43) when picked: border, icon and check, with a dark check mark. Sharp pain stays red. Frame 10a.
- **Profile tab and a Settings page (user, 2 Dec):** "the settings part should be behind the settings button you have given on the top right corner of the progress page … the progress tab name needs to be revised, simple, You or Profile will be better." The tab and its page are now **Profile** (I picked Profile over You as the more familiar word; a one-word swap if the user prefers You). The top-right button (a gear, was a sliders icon that did nothing) opens a **Settings** page with a back button: Privacy & consent, Units, Theme, Diet, Notifications, My gym, Log out, moved unchanged from the bottom of the page. Back from Privacy & consent returns to Settings; the setting sheets and the log-out checks open over Settings. Consent's hint reads "Change location anytime in Profile → Settings". The feature is still called Progress & check-in in the index. Frames 38 (Profile), 38j (Settings), 38a, 38b, 38e–38i over Settings.
- **Workout name on the Home day card (user, 4 Dec):** "the title of the workout like upper body A or chest and shoulders, that font is too big and thick, it's covering the whole card when the body part names are big." The name on today's card and on other days' cards was 26/700 off the type scale; it's now 22/600 (card-title size, lighter), wraps in the space left of the body figures and stops at two lines with "…"; the sub-line ("Machines & cardio") stays on one line. Frames 13, 14 and the day cards 14a–14n.
- **Profile header stays on screen (user, 4 Dec):** "in profile the profile title and the settings button should be sticky to the top." It pins like the onboarding step header: covers the status bar area, clear at rest, frosted with a hairline once content scrolls under it. Frame 38m (scrolled).
- **Theme in Settings (user, 2 Dec):** "add the option in the progress in the settings part, theme dark and light." A Theme row in Settings (after Units, moon icon) shows Dark or Light and opens a sheet with two tiles, each a small preview of that theme with a check ring, and Done. Picking one applies at once. In the prototype it is the same switch as the canvas's Dark / Light toggle; the row's value and the picked tile follow the page theme in CSS, so drawn frames stay right. No "System" option (only the two were asked for; see Open questions). Frame 38i.
- **Diet options (user, 4 Dec):** "add lactose intolerant, pescatarian", then "remove the lactose option, just add pescatarian and keep the buttons consistent" (a lactose on/off row under the tiles and a full-width Vegan tile were "what kind of designing are you doing"). **Pescatarian** is a fifth diet (Veg · Eggetarian · Non-veg · Pescatarian · Vegan) in onboarding and Settings → Diet (🐟). On Goal & schedule every diet tile is the same half width, so Vegan sits alone on the last row rather than spanning it (`.choice.pick.even`; Your health's Something else still spans). Lactose intolerant is `FEATURE-BANK.md` #36. Frames 09, 38g.
- **Continue stays off until the step is answered (user, 4 Dec: "why do we even have the continue button active when the info is not filled in the first step?"):** Your body needs Gender, Height and Weight (and no scan being read); Goal & schedule needs Main goal and Gym experience (Schedule and Diet are optional). Same as Add member and Build my plan (consent). `onbReady` in the file; the toasts in `onbNext` stay as a fallback. The off state is a solid grey pill with grey text (dark `--raised-2`, light #DCDCE1), not the faded one, which "almost merges with the bg" (user, 4 Dec); it applies to every bottom CTA. Your health still starts with Arjun's answers filled in (see Open questions).
- **Empty and filled fields look different (user, 4 Dec: "all input fields don't seem to have a default and filled state, filled or empty looks the same"):** an empty field has no fill, no shadow and a dashed outline (Select / placeholder in grey); a filled one is the solid card. Applies to the Body tiles (Height, Weight, composition), the Schedule rows, the note boxes (`.onb-ta`, by `:placeholder-shown`, solid accent while typing), the Your health "Something else" fields and the Report a problem dropdown. Choice tiles keep their own unpicked / picked states.
- **Settings sheets use big tiles (user, 4 Dec):** "refine setting page modals, I like the style of bigger buttons like the theme selection. The veg non veg can be vertical list not like filter tags." Units: two tiles per row like Theme, each previewing the member's own latest weight and height in that unit ("85.0 kg" / "187.4 lb", "178 cm" / "5 ft 10 in"), label and check ring below (Kilograms, Pounds, Centimetres, Feet & inches). Diet: a vertical list of 64px rows (emoji in a square, label, check ring; the pick has the accent border and tint). Report a problem's Problem / Feedback tiles were replaced the same day by an issue-type dropdown (below). Notifications (toggles), My gym and Log out are unchanged. Onboarding's diet question still uses chips. Frames 38f, 38g, 38k.
- **Report a problem: issue type (user, 4 Dec):** "problem and feedback doesn't have to be like that. Maybe it can have a drop down to select issue type: app related technical issue, gym issue, trainer issues, other." The sheet is now the dropdown (**Issue type**: App or technical issue · Gym issue · Trainer issue · Other, same style as Days per week in onboarding), What happened?, the optional screenshot, and Send, which stays off until a type is picked and something is written. Feedback is no longer its own choice (Other covers it). Problem / Feedback is `FEATURE-BANK.md` #33. Frames 38k, 38l (dropdown open). Where each type goes is an open question.
- **Log out asks first (user, 30 Nov):** "Log out stays red, but a pop-up should come up". The sheet: "Log out?", "Signed in as +91 …", Log out (red text) and Cancel. Afterwards it's the sign-in screen with the same number. Frame 38a.
- **Mid-workout guard (user, 30 Nov):** "some actions when a user is in an exercise should show the pop-up … you are in the middle of a workout … Continue workout, Stop workout … identify the actions."
  - Identified: **Log out** during a workout ("You're in the middle of a workout", N of 7 exercises done; Continue workout / Finish and log out, which saves the workout) and **Finish workout with exercises left** ("Finish workout?"; Continue workout / Finish workout). Frames 38b and 30c.
  - Not guarded: ✕ on the exercise, because it only minimises (the workout keeps running, with the bar back to it). Nothing else in the member app ends a workout.
  - If a new action could end or lose a running workout (e.g. switching gym, signing in elsewhere), give it the same sheet.
- **Other days on the Home week strip (27 Nov):** the user asked for rest day, previous day and next day views, then a missed workout day.
  - Tapping a day switches Home's day card. Today's card is unchanged and is the only one with Start.
  - Done day: Completed time, exercises and ratings, plus View summary, a read-only past workout.
  - Rest day: the plan's note and the next workout, which you can tap.
  - Upcoming: what's planned, plus View workout, with no Start.
  - Missed: a Missed tag, a ring dot on the strip and a dimmed figure, plus View workout.
  - Swipe (user, 27 Nov: "swipe option needs to be there to go to previous 7 days"): the strip follows the finger and the previous or next week slides in; a short drag snaps back; trackpad swipes work.
  - **Shrunk header (user, 1 Dec):** the collapse animation stays ("really good"); in the shrunk state the day names are single letters (M T W T F S S), crossfading from Mon/Tue… as the header shrinks. Frame 14.
- **Home split (user, 2 Dec):** "the summary for the whole week should be disconnected or separated a bit from the calendar and the workout card for the day." Asked before building; answers: keep the top (header, week strip, day card); **Up next** (only the next workout's card) moves up under the day card, and that's all on top; the **Training program card**, **This week + November tiles** and **muscle rings** move into their own **summary panel** below (the user, angry, 2 Dec: the program card is obviously summary, not daily): a rounded-top surface a shade lighter than the page with a soft top shadow (user's reference: a fleet app whose lower list sits on a raised sheet; "not exactly like the example, but that kind of split … a light colour … a shadow a bit"). The panel **follows the week picked in the strip** ("Last week · 9–15 Nov"; the program card's week and bar, workouts done of planned, visits in that week's month, sets by muscle; future weeks show 0 of planned; weeks before 9 Nov say Previous program); the shrunk calendar header **stays pinned**. The **Your trainer card is removed from Home** ("remove message coach completely … that's done in the message tab"; `FEATURE-BANK.md` #26). Up next keeps its section title and card (folding the title into the card was rejected: "no balance"); tapping the card opens that day's workout (read-only), back returns to today, and Full week opens the whole plan (user, 2 Dec: "that should take me to the specific day"). **Panel hierarchy (user, 2 Dec: "what is the main title of this section? there needs to be info hierarchy"):** a 22px title (This week / Last week / Week of …) with the dates on the right; the Training program card exactly as it was (eyebrow, Week N of 4 pill, name, the 1/3 bar, coach badge, View plan) minus the repeated "Beginner" in its sub-line; the Workouts and month tiles; a By muscle card with its heading inside. A merged program + stats card was tried and rejected (user, 2 Dec: "this card was fine the way it was … the bar with the 1/3 looked so good … revert"). **Panel type (user, 2 Dec: "the font sizes of all those cards are looking too small"):** card and tile headings 16/600 with a 36px icon square (By muscle matches the tiles), sub-lines and View plan 15, the dates beside the title 15, "Sets done / planned" 13, muscle names 15, ring badges 12; every panel card has 20px padding so contents line up. The coach badge stays 12 (at 13 it ran into View plan; it would collide on 360dp phones). **Sticky title (user, 2 Dec: "when we scroll up the title should become sticky, the section cover radius should go away on the top, the bg can also match the real bg of the screen", pointing to the fleet file's scroll behaviour):** the panel title pins right under the shrunk header (lower on other weeks, where the header keeps its week row); once pinned the panel joins the screen: the rounded top and shadow go, the panel takes the page background, its cards take the normal card fill (white with shadow in light mode), and the header's divider moves under the title so the two read as one bar. **Week controls (user, 2 Dec, reversing an earlier "leave it"):** "last week the top needs to hide anyway, it does it in the current week view … hide the calendar when we have the summary scrolled up … swipe and switch the week is not obvious to users. Give arrows on either side of the week date range on the right." So: the shrunk header drops its week row on every week (it already did on this week); while the panel title is pinned the week strip folds away too, leaving the greeting row and the title; the title row carries ‹ date range › (a fixed-width range so the arrows stay under the finger), and the arrows switch weeks at once when pinned (with the strip's slide when not). Switching keeps the panel where it was on screen. Weeks without a name read "2 weeks ago" / "In 2 weeks" ("Week of 26 Oct" plus the range didn't fit at 390 and repeated the date). The open header's week row with its own arrows is unchanged. **Title (user, 2 Dec):** the wording stays the week name, This week / Last week / Week of … ("this week last week is def the practical one"); the Your week / Week summary / Training alternatives were dropped. It's 22/500 ("looking too thick", then "font weight reduce"), and it shrinks to 17 once pinned ("on reaching top reduce the font size as well"; the line height stays 28, so the bar doesn't change height). It sits on the card edges (16px): moving the title and dates 36px in, onto the card text, was tried and reverted the same day (user: "remove that, align it like before"). Frames 14k (panel at rest) and 14l (title pinned).
  - The week label (This week / Last week / Next week + dates) has ‹ › arrows as the non-swipe alternative. No Today button: the user had it removed (27 Nov), so the arrows or a swipe lead back.
  - History: the previous program (from Mon 12 Oct, Mon/Wed/Fri) through Sun 6 Dec; the strip rubber-bands past the ends.
  - Frames are 14a–14g (14d is mid-swipe); the suffixes keep the existing numbers.
  - Sample data: Thu 12 Nov was missed, past workouts ran on plan v1, and Full Body B has a real 6-exercise list (`EX_B`). Data fixed to match: the Progress visits, the trainer's workout list, and Full Body B's tags (Core → Chest, since B has no core exercise).

### Gym Jodi trainer app (26 Nov 2026, frames 43–68)

The user named the trainer's main jobs for this iteration:
1. Approve AI plans. If the trainer doesn't approve, they give instructions and inputs, and the AI redoes the plan.
2. Help requests, such as spotting.
3. A list of all members, to check their info.

They hadn't fully reviewed the Gym Companion trainer screens. Build on these three and ask before adding more.

- **Plans:** the trainer still never types a weight.
  - **Approve or Regenerate (user, 3 Dec):** "what if there's an overall suggestion the trainer wants to make, not some particular exercise … it is limited just one at a time … heavier but less reps, that option is not there; it is better to remove those options." The review bar is **Regenerate** (secondary, sparkles) and **Approve vN**. Regenerate opens one box, "Instructions for Jod.ai", for the whole plan or any exercise in it ("Leg press heavier but fewer reps"); Regenerate in the sheet stays off until something is written. Exercise rows are read-only. The old per-exercise choices (Lighter / Heavier / Fewer reps / More reps, Shorter / Longer, Replace, "Request changes · N") are in `FEATURE-BANK.md` #30 and Feature Bank section F; frame 45 is gone.
  - Jod.ai rebuilds the plan from the paragraph (the prototype takes about 2.6 s and is deterministic: it reads exercise names, legs / upper body / cardio, "everything", and words like lighter, heavier, fewer reps, more reps, shorter, longer, swap; a named exercise beats an area, an area beats the whole plan). The next version shows "Changes from v1": the instructions quoted first, then each changed exercise with weights on one line and sets × reps on the next, and "was" values in the lists. The diff rows no longer carry a change tag, since the line spells out every change.
  - Approving applies the new version to the member's workouts. The member sees "Being updated" while Jod.ai works.
  - **Every row in Plans opens (user, 3 Dec: "I can't select a member in the prototype … check the review flow").** Arjun's plan starts approved, so To review only held sample rows that didn't open. Karthik (new member), Sneha (4-week update), Farah (rebuilding), Priya and Meera (approved) now have sample plans (`mplans` in the state), and approving or sending changes works for each; Arjun's own plan still drives his phone. Opening Farah's rebuilding plan finishes it in about 2.6 s.
  - **Review checked, 3 Dec:** the review lists **Full Body B** as well as Full Body A (B was one dead row, "Mon, Sat · 7 exercises", when it has 6), and changes in B say "Full Body B ·" in Changes from v1, since Leg Press is in both. A **4-week update** (frame 44a) shows each of Jod.ai's changes with its reason ("Too easy in 3 of 4 workouts"). The rebuilding card quotes the instructions that were sent. The equipment check counts both workouts ("All 12 exercises").
- **Help:**
  - **Faster requests (client list, 4 Dec):** "cut down the steps when a member asks for help during a workout (currently Accept → On my way → Resolve)"; the user: "no need for the steps, just show waiting and option to resolve for trainer, and resolve and cancel req for the user … if message is useful we can keep that too." A request is **Waiting** until someone resolves it; Accept and On my way are gone (`FEATURE-BANK.md` #37).
  - Trainer: every open request (any member's) shows "Waiting · 6:21 PM" and one **Resolve**; any trainer on shift can resolve any request. Spotting resolves in one tap. Pain and equipment still ask for the outcome, because it lifts or keeps the hold, or marks a machine out of order.
  - Member: the request sheet shows Waiting, "Sent to trainers on shift", **Message Ravi** and **Resolve**, with a small **Cancel** button top right in place of ✕ (user, 4 Dec: the ✕ beside a Cancel request link was confusing; "a cancel button (small) on top right in place of x … reduce the clicks to cancel"; one tap cancels, a tap outside just closes). "Stay near [station]" was removed ("that's obvious"). A **pain request has no member Resolve** (only a trainer in person can clear the hold; Cancel keeps the hold). Still waiting after 3 min: Send again. The exercise card's Trainer item says Waiting during a request.
  - Trade-off: with no Accept, two trainers can walk over to the same request, and the member doesn't see who is coming. Open question below.
  - Pain outcomes: Cleared in person (lifts the hold), Keep on hold today, Advised medical help.
- **Members:**
  - Every member of the gym, not just the trainer's own. There's a Mine filter.
  - Search and filters, with counts derived from the list.
  - The member record covers the profile, plan, body scans with report files, workouts and help history.
- **Add member (user, 27 Nov):** "the trainer app will also have owner/manager login"; trainers and managers register a new member's basic info so the member can sign in with that number by OTP.
  - Fields: name, phone (+91), **Start date and End date** (user, 1 Dec: "in the add member form we need to add start date and end date, two fields"), plus Trainer for the owner/manager. Don't add more fields without the user's say-so.
  - **Add member in steps (user, 1 Dec):** "have start and end date vertically … give option of months below … divide the name, phone number and dates into separate pages with the keyboard active; the calendar design needs to be the app style." Then "make it more futuristic": the user picked **Big type, no boxes** for Gym Jodi and asked for the **live membership pass** (the other sketched direction) to go in the Feature Bank. I merged both into the app first; the user was angry ("I asked the card thing in feature bank and the other one in our jodi one"); the pass is now only in `App/Feature Bank.html` section B (`FEATURE-BANK.md` #22). Then "disabled add member button and next buttons when the fields are not filled at all".
    - **Steps:** Name → Phone number → Membership, plus Trainer for the owner and managers. Thin glowing step segments in the header with "1/3"; done steps can be tapped to go back, and in Edit member every step can. (A labelled "Step 1 · Name" bar came first, the same day, and gave way to this.)
    - **Big type, no boxes:** a small "Add member" eyebrow, a 32px heading, and the value typed at 28px on a glowing underline (orange with an error).
    - **Keyboard up:** Name shows the letter keyboard (capitals at the start of each word), Phone the number pad; Next sits above the keyboard. In the prototype the drawn keys type, and so does the computer keyboard (the phone field keeps to 10 digits).
    - **Membership step:** Start date and End date stacked as big rows, the 1 / 3 / 6 / 12-month chips below (accent when picked). Start defaults to today; End can't be before Start; changing the start keeps a chosen length.
    - **Calendar:** dates open the app's own calendar sheet (one month, Monday first, ‹ › to change month, today ringed, the range from the start tinted, days before the start off). Renew's New end date uses it too.
    - **Buttons and checks:** Next and Add member stay off until the step has something in it (a name, any digits, an end date, a trainer). Pressing them checks the rest: a short number says "Enter a 10-digit mobile number", one not starting 6–9 says "Mobile numbers start with 6, 7, 8 or 9" (the prototype bug the user hit, 1 Dec), taken numbers are caught. Add member (or Save) checks every step and returns to the first with a problem.
    - **Member added (user, 1 Dec):** "coach name and subscription tenure is too small and the whole page is empty." Now in the same big type: the name and "Today, 6:20 PM · not signed in yet", then rows for Trainer (photo and full name), Membership ("3 months", "92 days", then Start date and End date side by side; user, 1 Dec: "the green line is a bit weird, just have the start date and end date") and Signs in with (the number only; "and a 6-digit code" was cut as not needed). Add another / Done stay.
    - Frames 57 (name), 57b (phone), 57c (membership), 57a (no end date yet, button off), 57d (calendar), 57e (owner's trainer step), 58 (number in use), 59 (added). Earlier versions (one form with dates side by side; labelled step bars) are in the Feature Bank, section C (#23, #24).
  - **Membership lengths and renewals (user, 1 Dec: "yes we should build this", "ability to select months would also be good"):**
    - **Length chips** 1 / 3 / 6 / 12 months under the dates, in Add member and in Renew. A length ends the day before the same date N months later (19 Nov + 3 months → 18 Feb). Any other end date goes in the date field.
    - **Ending soon** = 7 days or fewer left. The member's Home shows a notice ("Membership ends in 5 days", the date, "Renew at the front desk"; 14i). Staff get Ending soon and Ended filters on Members, with counts, and rows tagged "Ends 22 Nov" (orange) or "Ended" (neutral) (54c).
    - **Ended:** the member can still sign in and see history, progress and scans; Home says "Membership ended" and Start workout is off (the button and the action) (14j).
    - **Member record:** a Membership card with days left (or when it ended), the term, and Renew, which becomes the main button once ending soon or ended (55c). Arjun's sample term: 14 Aug 2026 – 13 Feb 2027.
    - **Renew** (trainers, the owner and managers): a sheet with the length chips and a New end date; the new term starts the day after the current end, or today if it has ended (55d). "Renewed until 18 Feb 2027".
    - Defaults I chose are in Open questions ("Membership defaults").
  - **Trainer (user, 27 Nov):** "could be whoever added them, and manager could assign one." A trainer who adds becomes the trainer; the owner/manager picks one and can change it from the member record.
  - **No expiry (user, 27 Nov):** the number stays in the system once added.
  - The Add member button is in the Members header: icon only (user-plus), next to your photo (user, 30 Nov: the labelled button was too big). A number that's already a member or already invited is caught on save.
  - The confirmation shows the sign-in number and the trainer, with Add another and Done.
  - The member's sign-in follows the existing invite path (Invite & verify). Until then they're an Invited row at the top of Members, with an Invited filter.
  - The invited sheet shows phone, added (when, by whom) and trainer, with Edit and Remove.
  - Frames 57–61.
- **Owner & manager (user, 27 Nov, frames 62–68):** they sign in to the trainer app. The user: "They can see their plan and their calendar attendance. They can see all trainers and then all the members under them and of course they can see all members."
  - I read "their plan and their calendar attendance" as each member's plan and attendance calendar. If the user meant trainer attendance, this needs changing.
  - Tabs: Members (all, each with their trainer; no Mine filter) and Trainers (each trainer → their members). No Plans or Help tabs: approving plans and help requests stay with trainers.
  - Member record: Trainer card with Change, the plan read-only, the November attendance calendar (the member's Progress calendar). Trainers see the attendance calendar too.
  - **Moving members (user, 30 Nov):** "select multiple members and move to a trainer; right now it's shifting all members or one at a time." Move members on a trainer's page turns the list into a selection (check circles, Select all / Clear, "N of M"); the bar "Move N members" opens the trainer picker; only the selected move. Frames 66b, 66c. Change in the member record still moves one.
  - **Adding members (user, 30 Nov):** "add member from the owner view of the trainer… we can select from all the members… categorize by trainers." Add members sits next to Move members (side by side; a trainer with no members shows only Add). The list holds every other trainer's members, grouped by current trainer (name, count, Select all per group), with a search. The bar shows "From Ravi 2 · Imran 1" and adds in one tap, because the destination is the page's trainer. Frame 66d. Desk research found the usual pattern starts from one member; grouping by trainer is untested, so test it with owners (research: research/2026-11-30-assigning-members-to-trainers.md).
  - **Removing a trainer (user, 30 Nov):** "The owner has to move them… no member without trainer at any point… if you delete the trainer with members we will show a popup… move members first… from there itself we can start the same move member flow, minimising new screens."
    - **The rule:** every member always has a trainer.
    - **The flow:** Remove trainer (red row at the bottom of the trainer page) → if the trainer has members, "Move members first" with Move N members → the same Move members screen with everyone selected (subtitle "then remove Sana"). Moving some to one trainer keeps the rest selected for the next move. When none are left, "Remove Sana Qureshi?" opens.
    - **No members:** a trainer with no members goes straight to the confirmation.
    - **Afterwards:** removed trainers leave the Trainers list and every trainer picker.
    - Frames 66e–66g.
  - **Adding a trainer (user, 30 Nov):** "Go ahead with add trainer." It works like Add member:
    - **Entry:** an icon-only add button in the Trainers header.
    - **Fields:** name and phone (+91) only. **No shifts for now** (user: "No need to add shifts now"), so a new trainer's rows say "added today" instead of a shift.
    - **Duplicates:** a number that's already a trainer, the owner, a member or invited is caught on save.
    - **Confirmation:** the sign-in number and 0 members, with Done and **Add members**, which opens the Add members flow for the new trainer.
    - **Sign-in:** the trainer signs in to the trainer app with that number and a code.
    - **Managers are added only by our team in the admin** (user, 30 Nov: "No need to have that manager thing, only admin").
    - Frames 65a–65c.
    - **Same big type as Add member (user, 1 Dec: "the trainer app has the old flow????"):** Add trainer is now two steps, Name → Phone number, with the keyboard up, glowing step segments, Next / Add trainer off until filled, and the 6–9 rule. The confirmation uses the same rows as Member added (Signs in to the trainer app with, Members 0) with Done / Add members. Frames 65a–65c.
  - The on-screen role word is "Owner" for the sample (Suresh Menon, Iron Temple's admin contact); managers get the same view.
- **Messages and Profile tabs (user, 4 Dec):** "trainer app needs to follow the pattern of the member app, the profile tab on the bottom nav bar would be better … messages should be there too." Discussed first; the user's answers: trainers message only their own members; no Messages for the owner for now; Profile "like the members settings page … a separate page, so I could add pages there too like equipment page, report/feedback, metrics, notification, theme, logout."
  - **Tabs:** trainer Plans · Help · Members · **Messages** · Profile (now **More**, below); owner Members · Trainers · Profile (now More). The photo button in every trainer header is gone (the account sheet, frame 43b, is `FEATURE-BANK.md` #39); Add member / Add trainer stay top right.
  - **Messages (69, 69a, 70):** the trainer's own members, with search and All / Unread; unread rows are bold with a count, and the tab shows the total. Arjun's row is the live chat: what he sends in his Trainer tab appears here and what Ravi sends appears on his phone (the canned "Got it…" reply in the member app is gone). Other rows are sample rows. **Message** on the member record opens the same chat (own members only).
  - **Profile (first version, 4 Dec; now More, below):** a card with name, role, branch, sign-in number, today's shift and my members; then rows **Metrics** (73: this week's plans approved, help resolved, time to resolve, members trained, and workouts by the trainer's members per day), **Equipment** (72, 72a: every station by type, out of order first, search; tap a station to mark it out of order or back in order; sample: Treadmill 2 out of order), **Notifications** (71a: new help requests, plans to review, messages from members), **Theme**, **Report a problem** (Member issue in place of Trainer issue), **Log out** (red, asks first). The owner's Profile has Equipment, Theme, Report a problem and Log out.
  - **Equipment on Help, then a More tab (user, 4 Dec):** Equipment went to Help (an untitled card, then a titled section, then below Resolved today), and the user rejected it: "help is the wrong place, it doesn't relate to help and spotting and disturbs the flow. Let's make the profile settings or more … a compact profile card, clickable, only phone number, name and maybe shift; on clicking the profile page opens, the current profile card as it is and below that everything in the metrics page … then we can have equipment there easily. This also allows flexibility: later shift check-in / check-out, attendance can go in the more tab." Now:
    - **Tabs:** trainer Plans · Help · Members · Messages · **More** (the ••• icon); owner Members · Trainers · **More**. Help is Open, Resolved today and History only.
    - **More (71, 71b):** a compact card (photo, name, phone; the trainer also gets today's shift with a green dot) that opens **Profile**; then Equipment, Notifications (not the owner), Theme, Report a problem, Log out. New pages (shift check-in / check-out, attendance) go here.
    - **Profile (73):** back to More; the full card (name, role, branch, sign-in number, today, my members), then **This week** (the metrics: plans approved, help resolved, time to resolve, members trained, workouts by your members per day). The owner's Profile is the card only. There's no separate Metrics row or page any more.
  - Defaults to confirm: what Metrics should count (and over which period); whether trainers may mark equipment out of order (and whether plans skip it at once); whether an owner can see trainers' chats.
- **Not carried over from Gym Companion's trainer app:** Today queue, check-in logging (attention coverage), transfer/escalate. See `FEATURE-BANK.md` #9.
- **Prototype limits:** in Members, only Arjun's row opens; the other members are sample rows. In Plans, every row opens (3 Dec).

---

## 4. Sets & reps tracking is parked

**Parked on 26 Nov 2026.** This covers Couldn't complete, the rep scroller, in-workout weight adjustment and feedback only after a full exercise.
- **Why it was built:** the user wanted to collect as much data as possible from each workout, to improve Jod.ai's plans.
- **Why it was parked:** the manager felt it asks too much of members.

**What happens next**
- It stays in `App/Gym Jodi.html` until the next phase. The user will ask for the removal; don't remove it unprompted.
- The full record is in `FEATURE-BANK.md` #1: the rules, the thinking, rejected variants, and the make-up set design that was never built.
- The screens and a working prototype are in `App/Feature Bank.html`, section A.

---

## 5. Open questions

| Question | Context |
|---|---|
| Edit exercise order / Do later (in the app since 4 Dec) | Built as drawn in Feature Bank E. Still open: Do later to the end or one place back; block some orders (coach review)?; does a changed order carry over?; should Jod.ai suggest an order from busy times? |
| Make-up set details | Only if sets & reps tracking comes back. `FEATURE-BANK.md` #1 |
| Does "How did it feel?" stay once sets & reps tracking leaves Gym Jodi? | Its "only after a full exercise" rule depends on Couldn't complete |
| Can the plan change weights between the 4-week reviews? | Plan v2 says "leg press up to 40 kg, after your feedback", and the weekly chat summary says "so it goes up to 40 kg". Both imply mid-cycle changes, which conflicts with Jod.ai restructuring only every 4 weeks. Also noted on the Figma Read me page |
| Admin sign-in method | Email + code (built) or Google Workspace sign-in |
| App logo | Placeholder: an accent tile with a dumbbell |
| Admin input focus colour | HTML uses the orange accent ring; Figma uses green. Ask before syncing |
| Port Jodi changes to Gym Companion? | Instant swaps, no photos, the calmer red |
| Finish workout flow and ••• menu | The user wants to rethink both |
| After a missed workout | Settled 4 Dec: the next visit does it and the rest move back one. Still open: what if two or more are missed (do only the latest? all in order?), does the 4-week program end later, and should the member tell the trainer why? |
| Safety tips (4 Dec) | Content needs the coach / physio review. Where are they entered: a field on the admin catalog item (like form cues), or written by Jod.ai? |
| Plan held for health answers (4 Dec) | Which conditions hold the plan? Prototype: Heart condition only, since the warning-sign question went; Pregnancy, High BP? (coach / physio review). Can any trainer on shift Clear to train, or only the assigned one? What does the member see after Advise a doctor (today: the same hold)? |
| Consent on Before you start (4 Dec) | The share check names Jod.ai and Coach Ravi (as Your health's "Only you and Coach Ravi see these answers"); the user said "our AI and trainers". Should it say the gym's trainers? Settled 4 Dec: the consent screen before step 1 no longer has the Fitness assessment line; the health answers are agreed once, on step 4. |
| Report a problem (4 Dec) | Who gets each issue type? Proposed: App or technical → our team; Gym issue → the owner / manager; Trainer issue → the owner / manager, never the trainer it's about; Other → our team. Should the member see where it went, and get a reply? |
| PRD gaps: cut or deferred? | The PRD leaves out nutrition, gamification, payments/UPI renewals, WhatsApp, shop and referrals, which were P0/P1 in `ROADMAP.md`. The mockups leave them out |
| Pricing | Stays out until PRD decision D-01 is signed off |
| Who can open a member's body scan reports? | Earlier rule: the member and *their* trainer. The trainer app lists every member, so decide whether any trainer on shift can open reports, or only the assigned one |
| Can a trainer ask Jod.ai for changes between 4-week updates? | Not built (the member record only has View plan). Ties to the plan-weight question above |
| Staff accounts | Mostly settled 30 Nov: our team adds the owner, managers and the first trainers in the admin; the owner adds trainers afterwards (Add trainer). Still open: can a manager be told apart from the owner on screen? |
| Occupancy: when has a member left? | The user's rule: 1–1.5 h after Start when there's no Finish. Use session length plus a buffer, capped at 90 min? Since members see a level, not a count, the exact rule matters less |
| New equipment: global or this gym only? | 30 Nov default: a new item joins the global catalog for every gym (our team owns it). Required fields: name + at least one muscle; should the AI description be required too? Is a Type field wanted? |
| Health check conditions (1 Dec) | The condition list and what each one changes need the coach / physio review. Should Heart condition or Pregnancy hold the plan for a trainer talk, like sharp pain does? |
| Membership defaults (1 Dec) | Built: Ending soon at 7 days or fewer; an ended membership stops Start workout but keeps sign-in, history and scans; any staff member (trainer, owner, manager) can renew; a renewal starts the day after the current end, or today. To confirm: the 7-day window; whether ended should block anything else (or give grace days); push reminders to the member at 7 days and on the last day (proposed, not drawn); should only the owner or front desk renew? |
| A member who leaves the gym | Not built. Today only invited members can be removed. Proposed: Remove member in the member record (owner and manager), sign-in stops, the record moves to a Former filter and is kept for a set time. Who can do it, and how long is history kept? |
| One app or two for staff? | 30 Nov default: one app; the role comes from the number (Trainer and Owner number cases in the prototype). If the trainer app ships separately, a member number there needs its own message |
| Who sets shifts? | "On shift until 10 PM" shows in Help, the help sheet and the account, but nobody sets it yet (fixed sample data). Owner schedule, trainer toggle, or the admin? |
| Help timings | 30 Nov default, kept 4 Dec: "Still waiting" after 3 min with Send again. What happens if still nobody comes (front desk, owner)? With no Accept (4 Dec), should the trainer's app show that someone opened the request, so two trainers don't both go? |
| Delete account | 30 Nov default: in Privacy & consent, red like Log out, deletes plan, workouts and body scans; signing in again with the number goes through the invite. Legal check (DPDP); what the gym's member list shows afterwards |
| Your health defaults (4 Dec) | Step 3 opens with Arjun's sample answers already picked (Injuries: Yes · Shoulder; Conditions: No), so Continue is always on. Clear them like step 2 and make both No / Yes questions required? |
| Gender options (3 Dec) | Built with Male / Female only, as asked, and required. Add Other or Prefer not to say? What Jod.ai changes with it (body-fat ranges, starting weights) needs the coach / physio review. Can the member change gender or the coach note later (Settings has Diet but neither of these)? |
| Theme: follow the phone? | Built with Dark and Light only (user, 2 Dec). Should there be a third option that follows the phone's own setting, and which theme should a new member start in? |
| Units | 30 Nov default: kg/lb and cm/ft. Since 4 Dec the onboarding picker converts every Body value (composition masses follow kg / lb); elsewhere the prototype changes only the label. Do Indian gyms need lb and ft at all? |
| Workout left running | If the member closes the app mid-workout and never finishes, it stays In progress. Auto-save after a few hours? |
| "Their plan and their calendar attendance" | Built as each member's plan and attendance calendar. Confirm the user didn't mean trainer attendance |
| Should the owner see Plans and Help? | Left out: approving plans and help requests stay with trainers. A manager who also coaches might want them |
| Trainer chat on the trainer side | Built 4 Dec (Messages tab, own members only). Still open: can a trainer message another trainer's member (e.g. covering a shift)? Should the owner see or join chats? Voice notes and photos from the trainer side? |

---

## 6. Planned and maybe

**Planned**
- **Next phase: remove sets & reps tracking from Gym Jodi** (the user's plan, 26 Nov; wait for them to ask).
  - Screens and prototype are already kept in `App/Feature Bank.html`.
  - In Figma, Gym Jodi frames 19–22 and 31 move to Exploration.
- Coach/physio review of the rule tables before launch.
- **Missing states (audit, 30 Nov).** The user asked which states and screens are missing and chose group 1 first.
  - **Group 1, done 30 Nov:** frames for states the prototype already had: 07a, 10a, 16a, 22a, 29a, 30a, 30b, 33a, 34a, 40a, and trainer empty lists 43a, 50a, 54a. Letter suffixes keep the existing numbers. The user's review added 30c, 38a and 38b (the confirmations above).
  - **Group 2, done 30 Nov** (user: "do group 2 next", then "if everything goes well in 2 do 3 as well; we'll address blockers together in the end"): sign-in code errors (02a, 02b), unreadable scan (07b, 40b), plan ready (13a), rest day as today (14h), no trainer on shift (28a), not accepted after 3 min (29b), pain outcomes on the member's phone (32a, 32b), finished early (34b), Settings rows (38c–38h). README lists what each does.
  - **Group 3, done 30 Nov:** staff sign-in in the prototype (Trainer and Owner number cases) and the account sheet with Log out (43b), the new-request banner (54b), a request another trainer took (51a), help history (50b), member record with a plan to review or a hold (55a, 55b), an off-today trainer (66a), Move members (66b).
  - **Not built, waiting on the user:** a member who leaves the gym; removing a trainer account. Defaults chosen in groups 2–3 that need a yes are in Open questions (rows marked "30 Nov default").
- Figma sync for the state frames (07a, 10a, 16a, 22a, 29a, 30a, 30b, 30c, 33a, 34a, 38a, 38b, 40a, 43a, 50a, 54a; groups 2–3: 02a, 02b, 07b, 13a, 14h, 28a, 29b, 32a, 32b, 34b, 38c–38h, 40b, 43b, 50b, 51a, 54b, 55a, 55b, 65a–65c, 66a–66g; added 30 Nov), the calendar frames (Gym Jodi 14a–14g, added 27 Nov) and the Add member and owner frames (57–68, added 27 Nov; Members 54 gained the button and an invited row; the member record gained Attendance), when the user asks. Figma frame 03 (Invite expired, HTML 06) moves to Exploration. Home 13–14 also gained the week label row. Trainer frames 45 (Change an exercise) and 46 (Request changes) move to Exploration (`FEATURE-BANK.md` #30); 44 and 49 get the Regenerate + Approve bar, 46 becomes the Regenerate sheet, and 44a is new (3 Dec). Onboarding 07 and 08 gain Gender, 10c becomes Before you start, and 10d (the coach note) is new (3 Dec). Trainer Messages and Profile (4 Dec): new 69, 69a, 70, 71, 71a, 71b, 72, 72a, 73; every trainer screen's tab bar and header changed; 43b moves to Exploration. Faster help (4 Dec): 29, 29b, 30a, 32, 50, 51, 52, 53, 55b changed; 29a, 30 and 51a move to Exploration. Goal & schedule (4 Dec): 09, 09a, 09b changed. Home day card title and the sticky Profile header (4 Dec): 13, 14, 14a–14n and 38 changed, 38m is new. Settings sheets (4 Dec): 38f, 38g and 38k changed, 38l is new. Height and weight picker (4 Dec): 07 and 08 changed (Gender below the scan, picker tiles), 08a is the height sheet, 08b (weight), 08c (body fat) and 08d (visceral fat) are new. Client list (4 Dec): new 08a, 09a, 09b, 12a, 14m, 14n, 20a, 20b, 22b, 30d, 30e, 38k, 44b; 09 (days dropdown, Custom), 20, 22, 26, 30b, 38j and 43 changed.
- **Admin equipment frames synced to Figma (1 Dec):** 10, 10a, 11 (no Gym QR), 12, 13, 13a, 13b, 13c, at the fixed 1280×800 screen size with the list or table cut off inside the card. The old 10, 12 and 13 (dropdown search, Bars & plates) are kept on Exploration · Admin after pilot. Still to sync: frames 06–09 at fixed height (the form scrolls; Figma still shows the full-length form).
- **Admin log out frames synced to Figma (1 Dec):** 03a, 03b, 06a. The Sidebar component's profile row has the ••• button. Gym Jodi Figma 11 (Home · scrolled, both themes) shows single-letter days in the sticky header; the scrolled-away strip keeps Mon–Sun.
- Figma sync for the Equipment page redesign (12, new 12a, and 13–13c behind the pop-ups) and the gym page's row hover (11), when the user asks. Also the gym page header (status beside the name, View, Setup / Details card titles) on 11 and the new 11a, 11b (2 Dec). The current Figma 12 (fields in every row, Save equipment) moves to Exploration · Admin after pilot.
- Figma sync for the sign-in screens:
  - 3 mobile screens; Jodi HTML frames are numbered 3 higher than Figma
  - 2 admin sign-in screens. The admin frame numbers in Figma match the HTML (03–14)
  - The user said "no need right away".
- Icons: we use **Lucide** (open source, ISC licence, 24 px grid, 1.75 stroke), plus custom icons for the dumbbell and filled play/pause. The user will add the Lucide library to Figma by hand.

- **Live gym occupancy (user, 30 Nov):** "give all users that number so they know how busy or empty the gym is… useful for spreading the people across the whole day." Arrivals come from the Start-workout location check; departures from Finish, or assumed 1–1.5 h after starting when there's no Finish. **Show a level, not a number (user, 30 Nov):** "with level we can get away with approx." Quiet / Usual / Busy against the gym's own usual pattern; members never see a headcount. Not designed yet. Full notes in `ROADMAP.md` #21.
- **Health device and nutrition integrations (user, 30 Nov):** Amazfit, Fitbit, Garmin and similar, then nutrition apps, "so that our app doesn't spread too thin and focus is on training." Integrate rather than build food or wearable features. Apple Health and Google Health Connect come first. Not designed yet. Full notes in `ROADMAP.md` #17.
  - **Nutrition on the roadmap (user, 30 Nov):** keep the nutrition tracker (#7), AI food photo logging (#13) and recipes (#18), but at lower priority. #7 and #13 moved to P2 (#18 was already there). If the integrations are built with nutrition apps, those 3 features are dropped.
- **UX research skill (user, 30 Nov):** `.claude/skills/ux-research/` does market and competitor research and helps plan primary research. Its findings feed feature decisions and `CASE-STUDY.md`.

**Maybe / later**
- Equipment entry from the owner and trainer apps (typed on the gym floor, photos taken there).
- After-pilot admin features: leads, plans and billing, legal and tax details, agreements, usage, support access, ops team. They are shown locked in the pilot file. (Multiple branches moved into the pilot on 26 Nov.)
- Members training at other branches of their brand (after the pilot).

**Engineering notes**
- Encrypt scan files at rest; build no admin or support view of them.
- Resolve short `maps.app.goo.gl` links on the server.
- Engineering supplies the equipment catalog (name, type, default weights, aliases). Don't build "all machines in the world" data.

**Admin pilot rules**
- **Brands and branches (user, 26 Nov):**
  - The Gyms page has two tabs:
    - **Gyms:** every gym, one row each, unchanged.
    - **Brands:** one row per brand, showing branch count, members and owner. A row opens the brand page.
  - Never merge gyms into brand rows, and never show a combined status for a brand. Its gyms can be live and setting up at the same time. The user was angry when I replaced the gyms list.
  - Brand page: its branches, plus "Add a gym", which opens the form with the brand filled in.
  - The form always asks for Brand and Branch:
    - The Brand field suggests existing brands; an exact name links to the existing brand.
    - The Branch field is required, so the first gym of a brand already has a branch name.
  - Branch owner: "Same as brand owner" for existing brands; untick it for a franchisee.
  - The on-screen word is "Brand". Members have one home branch; trainers belong to a branch.
- Our team sets up gyms in one go after a site visit.
- Trainers don't verify equipment.
- There are no partial "3 of 12" states.
- Don't add fields to Add a gym without the user's say-so.
- **Adding equipment (user, 30 Nov):** "Now it's a search and the equipment add goes to the very bottom."
  - **No equipment yet** (new gym, or 0 equipment): show the whole global knowledge base to select from. The search stays, but it filters the list instead of opening a dropdown.
  - **At least one item, or editing an existing gym:** the list (table), plus an Add equipment button that opens a pop-up with the same catalog list.
  - **Order:** added equipment goes to the top.
  - **Not in the knowledge base:** "a completely new equipment" with name, form cues (array), primary muscles (array) and an AI description (paragraph).
  - **Built (frames 10, 10a, 12, 13, 13a, 13b):** ticked items are added together (Add N items). Items already in the gym show Added.
  - **Defaults I chose, to confirm:**
    - a new item joins the global catalog for every gym, since our team owns the catalog
    - it's ticked and listed first under New
    - its type starts as Other (no Type field was asked for), and it can be changed in the table
    - name and at least one muscle are required; cues and description are optional
    - muscles are picked from a fixed list of 14
  - The old dropdown search is in `FEATURE-BANK.md` #17.
  - **The list's look (user, 30 Nov):** "inside a weird div that looks just like a search dropdown container." The list is now part of the card, like the equipment table: rows edge to edge with dividers and no inner box.
  - **Scrolling (user, 30 Nov):** "the search should stick to the top and the selected and add items right below it … the create gym buttons should also be stuck to the bottom." Then (user, 30 Nov): "the whole box should be stuck, the scroll of the list of equipment should be within it, nested; we are scrolling the whole page." So the page doesn't scroll: the Equipment card fits the screen (no taller than its content) and only the list, or the equipment table's rows, scrolls inside it. Then (user, 30 Nov): "the table is not nested properly, the titles are scrolling separately": the table's column titles now sit outside the scrolling area with the card header (same column widths), so only the rows move. The title, steps, card header, search with the selection row, and footer stay put. In the pop-up, the rows scroll between the search and the footer.
- **Same scrolling on every Add a gym step (user, 30 Nov):** "the indicator that shows which step we are on gets scrolled up, what's the point then." Steps 1–2 (and Edit gym) now work like step 3: the page doesn't scroll, the title, step indicator and footer stay put, and only the form scrolls between them. Frames 06–09 are fixed-height like 10.
- **No Bars & plates (user, 30 Nov):** "No need to have the bar plates box at all." The card and the gyms' bars and plates data are gone (`FEATURE-BANK.md` #18).
- **No Paste a list (user, 30 Nov):** "Remove paste list." (`FEATURE-BANK.md` #19.)
- **Equipment photos (user, 30 Nov):**
  - **No bulk Upload photos:** "how the hell will the admin upload photos universally … that button makes no sense at all." It gave photos to items in list order. Matching by file name was rejected: "we'll click photos on phone and transfer to PC … how will we name the machines." The user said not to record it in `FEATURE-BANK.md`.
  - **Up to 3 photos per machine** (user: "for a single machine we can add multiple photos maybe 3 max"), added on its row. No photos: the camera opens the file picker. With photos: the thumb shows the first and +N and opens Photos (3 slots, × removes, an empty slot adds). Frame 13c.
- **Item count in the card header (user, 30 Nov):** "need to incorporate number of items in the list better." "Equipment" carries the count; "N without a photo" sits under it. The row under the table is gone.
- **Faint text darker in light mode (user, 30 Nov):** "the color of these things everywhere are too light", then "darker in white mode". Light mode only, in the admin pilot, Gym Jodi and Figma: `--text-3` #AEAEB5 → #76767E (about 2.2:1 → 4.5:1 on white), and `--text-2` #6E6E76 → #5E5E66 so it stays darker than `--text-3`. Dark mode is unchanged (#5E5E5E, about 2.6:1 on cards); ask before raising it.
- **Secondary text brighter in Gym Jodi dark mode (user, 2 Dec):** "this grey you are using everywhere … contrast is not enough, looks like a disabled state text." `--text-2` dark #9A9A9A → #B4B4B4 (5.5:1 → 7.5:1 on the panel cards, 9:1 on the page), still a clear step below white. `--text-3` (#5E5E5E) stays the placeholder / disabled grey, and light mode is unchanged (#5E5E66, darkened 30 Nov). Figma's `color/text/secondary` Dark value needs the same change at the next sync.
- **No Gym QR (user, 30 Nov):** "qr not required." The gym page's Gym QR download row is gone; members are invited by number and Start workout checks location (`FEATURE-BANK.md` #20).
- **Log out asks first (user, 1 Dec):** the admin had no log out. Built like Gym Jodi's (38a): the sidebar's profile row (name, role, •••) opens a menu with the signed-in email and Log out in red text; Log out asks "Log out?" with "Signed in as …", Cancel and Log out. With unsaved work (Add a gym, Edit gym, or the Equipment page changed since it opened) the pop-up names it ("The new gym isn't saved") and offers Keep editing / Discard and log out. Afterwards: sign-in with the same email filled in. Frames 03a, 03b, 06a. The admin's red is still the older `--red` (#FF5A5F) it uses for field errors.
  - **Pop-up layout and hover (user, 1 Dec):** "there is no button hover in the pop-up, the alignment is lazy too." The pop-up is now a centred card (logout icon in a raised circle, title, one line, two equal 40px buttons). Every admin button now has hover (primary lighter, or darker in light mode; secondary raised; Log out a faint red tint), a 98% press and a 2px accent focus outline.
- **Gym page rows open their flow (user, 1 Dec):** "the 3 items need a hover state even on clicking the line we should open the add and edit flows." The setup rows (Gym details & logo, Equipment, Trainers) and a live gym's rows: the whole row opens the same flow as its button, with a hover tint; Enter or Space works from the keyboard. The Gym details & logo row opens the logo upload, like its button. Frame 11.
- **Back link on the gym page (user, 1 Dec):** "gym detail page has no back button." It now starts with "‹ Gyms", or "‹ [brand]" when the gym was opened from that brand's page (kept through Equipment and Edit gym). Frame 11.
- **Equipment file and the gym page header (user, 2 Dec):** the dev team added a way to view and download a gym's equipment as a Markdown file in the live build; the user asked for it in our file, with the Live tag moved ("the live tag is disconnected from the gym title … feels like a button in the top right corner") and the label kept short ("view is simple … equipment word is too long; it's an internal admin page"). Now: the status (Live / Setting up) sits right after the gym's name; the top right holds actions only: **View** (file icon rather than an eye, so it isn't read as "see it as members do"; shown once the gym has equipment) and Call contact. View opens a pop-up titled with the file name (`[brand]-[branch]-equipment.md`), the Markdown in a scrolling monospace box, **Copy** (secondary) and **Download** (primary); ✕, Esc or a click outside closes it, with no Close button (it duplicated ✕). The cards are **Setup** (left) and **Details** (right), no longer both "Gym". The file mirrors the dev's format (gym and branch IDs, then each item's catalog ID, type, quantity, weights, description, form cues, muscles); our sample data has no AI descriptions, so it shows what the gym and catalog hold. Frames 11 (setting up, tag beside the name), 11a (live), 11b (the file).
- **Equipment page redesign (user, 1 Dec):** "time to redesign … we have been using the add gym flow … use the width … the photos icon can be bigger, it doesn't have to look like an input box … Give edit button in line, that's when that line goes to input fields and edit mode … add one more field there, description."
  - **Read first, full width:** a 64px photo thumb (+N), name, type, qty, weights and description, with Edit on each row. Add equipment sits top right; the title carries the count, with "N without a photo" under it. Header row as a band across the card; more space in the top section (user, 1 Dec: "a bit cramped up in the top section … title row better").
  - **Edit** turns that row into fields with three icon buttons: Remove (bin), Cancel (✕) and Save (✓, accent), with tooltips (Enter saves, Esc cancels; the name is required). Icons, not text (user, 1 Dec: "only icons … close button x and check mark for done/save … will look clear"); the bin sits apart so ✕ isn't read as remove. **Remove only appears after Edit** (user, 1 Dec: "delete should come up only after pressing edit").
  - **One row at a time, and a pop-up before changes are lost (user, 1 Dec):** "pop-up when I have opened a line in edit mode and I click edit somewhere else or click some other place." A click outside the open row (Edit on another row, Add equipment, the back link, anywhere on the page) closes it; with changes, "Save changes?" ("Changes to [name] aren't saved") offers Discard / Save and Keep editing, then lets the click go ahead. The account menu keeps its own log-out check. Frame 12b.
  - **Saves as you go:** the page has no Save or Cancel at the bottom any more. A row's Save, items added from the pop-up and photos apply at once. Remove takes effect at once, with Undo in the toast (my default; a confirm pop-up is the alternative). The old page is `FEATURE-BANK.md` #21.
  - **Description:** optional, a line or two about this gym's machine (attachments, settings, brand); empty shows —. To confirm: what it's for (I assumed Jod.ai and members can read it), and whether Add a gym's step 3 table should get the same read-first rows and Description (it still has fields in every row).
  - Frames 12 (redesigned), 12a (editing a row) and 12b (leaving a changed row); 13–13c now sit over the new page.
- **Prototype: Check required fields (user, 30 Nov):** "disable the field required, I can't check stuff fast." A toolbar switch, off by default. While off, Next and Save never stop at an empty or badly formatted field, and empty names get placeholders ("New gym · Main", "New equipment 1"). A name already in the catalog is still caught. The tests turn it on. The developer rules still define every validation.

---

## 7. Building and checking the HTML files

The HTML files are design references, not production code; developers choose their own structure. Each file in `App/` is self-contained, with no build step, and it's the source of truth. Edit it directly.

`App/Feature Bank.html` is a frozen copy of the Gym Jodi code from 26 Nov 2026, with its own canvas. To park another Jodi feature, add a section, and frames whose state shows it, to that file's canvas script at the end of the file. Features built after 26 Nov need their own self-contained code there (section B's pass and its B0 prototype use `pb`-prefixed CSS and JS; section E's reorder flow and its E0 prototype use `ro`; sections C and D show screenshots from `App/feature-bank/`).

**Code structure inside each file**

| Piece | What it is |
|---|---|
| `S.<name>(state)` | Member screens. Each returns `{ body, fixed, pb }` |
| `T.<name>` | Trainer screens (Gym Companion, and Gym Jodi's trainer app) |
| `D.<name>` / `O.<name>` | Desktop pages (owner console / admin) |
| `C` | Components |
| `A` | Prototype actions |
| `BRAND` | Gym branding |
| `FRAMES` | Canvas frames: `[id, label, ref, state, hint, scrollTo]` |

- Put demo notes in frame hints, never in the screens.
- **Gym Jodi type scale (font check, user, 2 Dec: "we need to do a font check … you have been making mistakes").** Use these and nothing in between: page heading `.h1` 30/36 800 (-.025em) · card title `.h2` 22/28 700 · Home panel title 22/28 500 (17 when pinned) · section title 19/700 · card heading, nav title, CTA 17/600 · list title 16/600 · onboarding question `.onb-q` 17/600 · body 15 · small 13 · caption 12 · eyebrow and tag 11/600 (eyebrow uppercase, .08em, text-2) · big-type values in Add member 28/600. Display numbers (stat 44, timers) and the drawn keyboard are the only exceptions. Grep the scale before adding a size.
- Before naming a new CSS class, grep for it: `.wt`, `.wk`, `.live` and `.ph` (a 150px photo placeholder) already exist in the base CSS and once clashed. `.ph` broke the empty Trainer field in Add member (30 Nov); it's now `.am-ph`. The removed rest timer's `.rest` bar (position absolute) made the weekly plan's rest-day rows float over the list; it's now `.rest-bar` (2 Dec).

**Checking screens**
- Use headless Chrome, run outside the sandbox, with `--screenshot` or `--dump-dom`. The Claude-in-Chrome extension couldn't reach localhost here.
- The app has no URL parameters. For screenshots of single frames, append a small viewer script to a scratch copy (not committed) that hides every frame except the ones you want and sets the theme class on `body`.
- Scroll-driven states (Home's shrinking header and the pinned panel title) need a real-time capture: with `--virtual-time-budget`, CSS transitions stall when the page reads layout during them, so the header looks half-shrunk. Drive Chrome over the DevTools protocol instead (Node 23 has `WebSocket` built in: launch with `--remote-debugging-port`, `Runtime.evaluate` to scroll, wait in real time, `Page.captureScreenshot` with a clip). Static frames are fine either way, since they open with transitions off.
- Images in `Inspiration/` are `.webp`. Convert them with `sips` before viewing.

---

## 8. Figma

Figma file `Ymy4LJVsha2qGaSKvsyq3D` was built on 26 Nov 2026.

| Page | Contents |
|---|---|
| Cover | Cover frame |
| Read me | Notes for developers: pages, tokens, components, conventions, trainer app, open questions |
| Foundations | Colour, type, spacing, radius and effects |
| Icons | 71 icon components |
| Components · Mobile | 55 components; the 7 trainer ones are in Docs · Trainer (Tab bar · Trainer, Filter chip, Member row, Plan exercise row, Check row, Detail row, Text area) |
| Components · Desktop | 21 components, including Tab, Brand row and Table header · Brands. Gym row has a Setup variant (Done / 2 of 3 / 1 of 3). Equipment row has Photos = 0 / 1 / 2 / 3 (+N badge); Catalog row (Default / Ticked, Name and Meta text properties) is for the catalog list (1 Dec) |
| Gym Jodi · Member & trainer app | Sections 1–4: 39 member screens. Section 5: 14 trainer screens (43–56, same numbers as the HTML). Dark row on top, Light row below |
| Platform Admin · Pilot | 19 screens, 1280 wide, Light mode. Frame numbers match the HTML (03–14 plus 03a, 03b, 06a, 10a, 13a, 13b, 13c), including the Brands tab, brand page, existing-brand form steps and the equipment pop-ups; sign-in (01–02) isn't in Figma yet. The search field's focus ring is still green in Figma (open question) |
| Exploration · Gym Companion | Locked capture |
| Exploration · Admin after pilot | Locked capture, plus a section with the admin pilot's replaced equipment screens (dropdown search, Bars & plates; before 30 Nov) |

**Tokens and styles**
- Variable collections: Primitives, Color (Dark and Light modes), Spacing, Radius, Size. 155 variables, each with its CSS name as web code syntax.
- Light-mode text (30 Nov): `color/text/secondary` → `neutral/650` (#5E5E66) and `color/text/tertiary` → `neutral/550` (#76767E), two primitives added for it. `neutral/600` and `neutral/400` are now unused by the Color collection. Dark mode is unchanged.
- Styles: 25 Inter text styles and 6 effect styles.
- Light screens are clones with the Color collection's mode set to Light.

**Plugin API gotchas**
- `resize()` resets sizing modes, so set the sizing modes after resizing.
- Lay out variants manually (layout mode NONE).
- An instance swap renames the nested layer, so find icons by position.
- `setFileThumbnailNodeAsync` isn't supported.
- Calling `findAll` on a TEXT node throws.
- Re-binding a paint to the variable it's already bound to leaves the raw colour (often white). Clear `fills` first, and give the base paint the variable's resolved colour.
- `setBoundVariableForPaint` drops `opacity`; spread it back on (`{ ...paint, opacity }`). Instances may still ignore it, so prefer solid tokens.
- Sizes inside an instance can't be overridden: a nested instance throws, and a nested frame or rectangle is silently ignored. Use a variant (e.g. Gym row Setup) or size it in the main component.
- Radius variables are named `radius/card`, `radius/sheet`, `radius/lg` (no numbers).
