# Feature Bank

Features we built or designed and then took out, changed, or held back, usually after stakeholder feedback. Each one keeps its screens and the reasoning behind it, so it can come back later without starting over.

- **Screens:**
  - [App/Feature Bank.html](App/Feature%20Bank.html) has parked features that would otherwise be lost. It includes a working prototype.
  - Older features still live in `App/Gym Companion.html`, `App/Platform Admin.html` or git history, linked below.
- **Figma:** parked screens go on the Exploration pages.

**Adding an entry.** When a feature is cut or changed:
1. Add an entry here with the date, who asked, and what they said.
2. Keep its screens. Either add a section to `App/Feature Bank.html`, or link to where they already live.
3. Never delete a working prototype.

Each entry covers the following.

| Field | What to write |
|---|---|
| **Status** | Parked / Replaced / Not built, with the date |
| **Screens** | Where the mockups live |
| **What it is** | One or two lines |
| **Why we built it** | The intent |
| **Why it changed** | Who decided, and their reason |
| **Thinking** | The rules and the choices behind them |
| **Rejected variants** | What was tried and dropped |
| **To bring it back** | What to decide or check first |

---

## Parked

### 1. Sets & reps tracking and in-workout adjustment · GymJody

**Status:** Parked on 26 Nov 2026. It's still in `App/GymJody.html` and will be removed in the next phase.

**Screens**

| Where | Frames |
|---|---|
| `App/Feature Bank.html`, section A | Prototype A0 and frames A1–A7 |
| `App/GymJody.html` (until removed) | 22–25 and 34 |
| Figma, GymJody page | 19–22 and 31. Move them to Exploration when the feature leaves the app |

**What it is**

Members record what actually happened on each set:
- **Couldn't complete** sits next to "Set N done" and opens a rep scroller. 0 means the set wasn't done.
- The remaining sets adjust on the spot.
- "How did it feel?" (Too easy / Just right / Hard) appears only after a fully completed exercise.

**Why we built it**

To collect as much as we can from each workout (reps per set and how each exercise felt) so Jod.ai's next 4-week plan fits the member better. The trainer sees the same data when approving the plan.

**Why it changed**

The manager felt it asks too much of members.

**Rules (built)**

| Situation | What happens |
|---|---|
| Missed by 1–2 reps | Same weight |
| Missed by 3 or more | Remaining sets about 10% lighter, shown as "35 kg · was 40" |
| 0 reps | The set shows "Not done"; remaining sets about 10% lighter |
| Weight steps | 1 kg up to 10 kg (dumbbells), 2.5 kg above |
| Undo | Restores the plan |

The code is `replan()` in GymJody. A 0-rep save sets `skip: true`.

**Thinking behind the choices**

- **The member keeps going after a miss.** If you can't finish set 2, you don't walk away from the exercise; you do set 3 lighter. The user asked us to think like a trainer here. An earlier build blocked the rest of the exercise after a short set.
- **No feedback question after a short exercise.** The reps already show it was hard, so the screen moves straight on.
- **Orange marks only the short number** ("32/36"). Full reps are green ("36/36"), which gives the member something to chase. A screen full of orange after a hard day would feel like failing.
- **The label is "Couldn't complete", never "Fewer reps".** The user called "Fewer reps" stupid: this is an app talking, not two people. "Finish exercise early" was cut because it meant the same thing.
- **Undo is an explicit button.** Tapping a done set never un-marks it; the user called toggling "broken".
- **The sheet holds only the essentials:** "Set N · Exercise", the weight and the plan, the scroller (starting at plan − 1), and Save.
- **A certified coach or physio must review the rule table before launch.** Devpixel has no fitness staff.

**Make-up set (designed, not built)**

Problem: with 0 reps on a set, today's rule lowers the remaining sets, so the member does one set fewer (frame A4).

Requirement (user, 26 Nov): the member still completes every planned set.
- The 0-rep set stays in the list, disabled.
- A new card with the **same set number** appears directly below it, at the reduced weight.
- The remaining sets follow at that weight.

```
Set 1   40 kg     0/12        ← disabled
Set 1   32.5 kg   12 reps     ← added, now current
Set 2   32.5 kg   12 reps
Set 3   32.5 kg   12 reps
```

Proposed details, not confirmed yet:
- **Trigger:** only a 0-rep set gets a make-up. A partial set (1 rep or more) counts as a set.
- **Weight:** about 20% lighter, rounded to the plate step (40 → 32.5 kg). If someone gets no reps at 40 kg, 10% lighter (36 kg) usually fails too.
- **Second failure:** one make-up per exercise. Another 0-rep set ends the exercise, tells the trainer and skips the feedback question. Two total failures mean the plan weight is wrong, which needs a person, not further cuts.
- **Undo:** undoing the 0-rep set removes its make-up card, as long as the make-up isn't done yet.
- **Records:** the failed attempt stays in the log for Jod.ai and the trainer. Summaries count completed sets against the plan ("3/3 sets").

**Rejected variants**

- A number grid for entering reps.
- A copy of the onboarding weight ruler, with ticks. The user had meant that as an example of the interaction, not a spec.
- A live "Next set" preview inside the sheet.
- A red "Pain or discomfort" link in the sheet ("looks horrible"). Pain is reported from the ••• menu and the Trainer sheet.
- Tapping a set to toggle it between done and not done.

**To bring it back**

- Confirm the make-up set details.
- Decide whether "How did it feel?" stays in GymJody once this goes. Its "only after a full exercise" rule depends on Couldn't complete.
- Get the coach/physio review.

---

### 22. Live membership pass · GymJody Add member

**Status:** Parked on 1 Dec 2026 at the product designer's request. GymJody's Add member uses big type with no boxes; the pass lives only in the Feature Bank.

**Screens**

| Where | Frames |
|---|---|
| `App/Feature Bank.html`, section B | Prototype B0 and frames B1–B4 (name, phone, membership, member added) |

**What it is:** a dark membership pass at the top of every Add member step that fills in as the trainer answers: the name (with a caret), the phone number, the date range with its length, and the trainer. The confirmation showed the finished pass.

**Why it was built:** asked to make Add member "more futuristic" (1 Dec), I sketched three directions: this pass, big type with no boxes, and a timeline for the dates. The pass fills the empty space on the typing steps with the member's own data.

**Who changed it and why:** the product designer chose big type with no boxes for GymJody and asked for the pass in the Feature Bank. I first merged both into the app by mistake; it was taken out the same day.

**Rules:** dark card in both themes, lit by the gym's accent, gym name top left. Empty lines are dimmed ("New member", "+91 ····· ·····", a dashed Start → End). The current step's line shows a caret; on the dates step the bar pulses. The badge says 1 / 3 / 6 / 12 months when the dates match one, otherwise N days ("Member" before dates). The footer names the trainer (the one who adds, or the owner's pick; "Trainer not set" until then) and "Valid till [end date]".

**Rejected variants:** none built. The third direction, a timeline for the dates (a glowing bar dragged or snapped to 1 / 3 / 6 / 12 months), was sketched only.

**To decide before bringing it back:** where else it shows (the member's own app as a membership card, the member record, the invited sheet); whether it still fits small phones with the keyboard up.

## Replaced in GymJody on 1 Dec (screens in the Feature Bank)

| # | Feature | Replaced by | Why (who, when) | Screens |
|---|---|---|---|---|
| 23 | Add member as one form: name and phone (27 Nov), then Start date and End date side by side with the phone's own date picker, Trainer field for the owner | Steps: Name, Phone number, Membership (dates stacked, 1 / 3 / 6 / 12-month chips below), Trainer for the owner; the app's own calendar | The product designer (1 Dec): "have start and end date vertically … give option of months below … divide the name, phone number and dates into separate pages with the keyboard active; the calendar design needs to be the app style" | `App/Feature Bank.html` section C (`App/feature-bank/add-member-dates-side-by-side.jpg`); name-and-phone form: `git show 135e885:"App/Gym Jody.html"` frames 57–58 |
| 24 | Add member steps with labelled bars ("Step 1 · Name", Add a gym style) and boxed fields | Big type with no boxes and thin glowing step segments with "1/3" | The product designer asked to make it "more futuristic" and picked big type from three sketched directions (1 Dec) | `App/Feature Bank.html` section C (`App/feature-bank/add-member-step-labels.jpg`) |
| 25 | Onboarding health check as "Right now, do you have…" / "How do you feel today?": No pain · Some stiffness or muscle soreness (amber when picked, 30 Nov) · Sharp pain or unusual symptoms (hold), under a flat list of body areas | "Your health": medical conditions, injuries or pain (head to toe, Recent or Long-term), warning signs during exercise (hold) | The product designer (1 Dec): "how are you feeling today is a bit weird in the onboarding, it's about the whole health of the user". Today's pain is asked in the pre-workout check | `git show cdb2e02:"App/Gym Jody.html"` frames 10, 10a |
| 26 | Your trainer card on Home: Coach Ravi Kumar with the on-shift dot, "On shift until 10 PM", Next check-in Thu 26 Nov, and a Message link | Removed from Home; messaging is in the Trainer tab | The product designer (2 Dec): "remove message coach completely from this because that's done in the message tab too". The next check-in date only showed here; decide where it lives if it's needed | `git show cdb2e02:"App/Gym Jody.html"` frame 13 (scroll down) |

## Simplified in GymJody on 2 Dec (screens in the Feature Bank)

| # | Feature | Replaced by | Why (who, when) | Screens |
|---|---|---|---|---|
| 27 | Onboarding health check, each picked injury area marked **Recent** or **Long-term** (a two-way switch per area, listed under the areas); the trainer's plan review and member record showed "Shoulder (recent), Knee (long-term)", and the plan check read "Shoulder · recent" | The same three cards without the switch: the areas are listed as picked ("Shoulder, Knee, Left heel") | The product designer (2 Dec): "we need to refine the onboarding questions, there is too much complexity … remove the long term short term for now. Add the current flows to the feature bank" | `App/Feature Bank.html` section D (`App/feature-bank/health-check-recent-long-term.jpg`, frames 10, 10a, 10b, 10c as built 1 Dec) |

| 28 | Health check as three cards with pill chips, options grouped (Upper body / Back & hips / Legs; Heart & breathing / Hormones & metabolism / Other) and a small No / Yes switch beside each question | Goal & schedule's style: grey question labels, No / Yes tiles, one flat list of two-column tiles per question, Somewhere else last | The product designer (2 Dec): "why are you categorising the options, also the buttons are so small … it makes it look like only legs has the somewhere else option … the whole style looks like it's from another app" | `App/Feature Bank.html` section D (the same screenshot as #27 shows the grouped cards) |

**#28, why it was built:** groups were meant to make 11 areas read like a body rather than a jumble. **Why it changed:** a group label above "Somewhere else" tied it to Legs, the chips and switches were too small to tap, and cards with white-filled chips matched no other onboarding step. **To bring it back:** don't; if the list grows past about 12, consider a body diagram instead.

**#27, why it was built:** the user asked on 1 Dec to tell a chronic injury from a temporary one ("we don't consider chronic injury or temporary"), so Jod.ai could treat an old knee differently from last week's strain. **Thinking:** one switch per picked area, no default, so nothing is assumed. **To bring it back:** decide what each answer changes in the plan (the coach / physio review has to sign that off first); if it changes nothing, the trainer can ask in person.

The removed code (from `App/GymJody.html`, 2 Dec), to restore it:

```js
// state: areaType:{ shoulder:'recent' } next to areas
// S.onbLimits, under the area chips:
${areas.length ? `<div class="hc-chosen">${areas.map(k => `<div class="hc-ty"><span>${k === 'other' ? (esc((s.areaOther || '').trim()) || 'Somewhere else') : AREA_L[k]}</span><div class="seg"><button class="${at[k] === 'recent' ? 'on' : ''}" data-act="areaType" data-arg="${k}:recent">Recent</button><button class="${at[k] === 'long' ? 'on' : ''}" data-act="areaType" data-arg="${k}:long">Long-term</button></div></div>`).join('')}</div>` : ''}
// action
areaType(arg){ const [k, v] = arg.split(':'), at = { ...(P.areaType || {}) }; at[k] = at[k] === v ? undefined : v; if (!at[k]) delete at[k]; P.areaType = at; },
// area() and injury() also cleared P.areaType for removed areas; hcItems() added ` (${at[k] === 'long' ? 'long-term' : 'recent'})`
```
```css
.hc-chosen{display:flex;flex-direction:column;gap:8px;margin-top:16px;padding-top:16px;border-top:1px solid var(--line-2)}
.hc-ty{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 6px 6px 14px;border-radius:14px;background:var(--card-2)}
.theme-light .hc-ty{background:var(--raised)}
.hc-ty>span{font-size:14px;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hc-ty .seg{flex:none;background:var(--raised)}
.theme-light .hc-ty .seg{background:var(--card)}
.hc-ty .seg button{height:28px;padding:0 12px;font-size:12px}
```

**#23, to bring it back:** one form is quicker at a busy front desk when the trainer already knows everything. If that's needed, keep the steps for new staff and offer a single-page Edit.

## Replaced in GymJody on 3 Dec (screens in the Feature Bank)

| # | Feature | Replaced by | Why (who, when) | Screens |
|---|---|---|---|---|
| 30 | **Per-exercise changes in the trainer's plan review**: tap an exercise, pick one change (Lighter / Heavier / Fewer reps / More reps, Shorter / Longer for cardio, or Replace with an approved alternative) plus an optional note; changed rows got a tag; Approve gave way to "Request changes · N"; the sheet listed the changes above an "Anything else to change" box | **Regenerate** beside Approve: one paragraph for Jod.ai about the whole plan or any exercise ("Leg press heavier but fewer reps"); exercise rows are read-only | The product designer (3 Dec): "what if there's an overall suggestion the trainer wants to make, not some particular exercise … it is limited just one at a time … what if the trainer wants to select an exercise and say heavier but less reps, that option is not there; it is better to remove those options" | `App/Feature Bank.html` section F (`App/feature-bank/plan-review-exercise-changes.jpg`); code: `git show 4170712:"App/Gym Jody.html"` frames 44–46 |

**#30, why it was built:** the PRD's trainer review, made safe for Jody (26 Nov): the trainer never types a weight, so each change was a fixed step Jod.ai could apply exactly (about 10% lighter, one weight step heavier, ±2 reps, ±5 min), and Replace offered only the alternatives already approved with the plan. **Why it changed:** one fixed change per exercise couldn't express common asks (heavier *and* fewer reps), and there was no way to say something about the whole plan without first tapping an exercise. **To bring it back:** only as a shortcut alongside the paragraph, never instead of it; allow several changes per exercise; decide whether the trainer should see the exact numbers before sending (the old fixed steps did that) or only in the next version.

## Replaced in GymJody (screens kept in Gym Companion)

GymJody replaced these. Their screens still work in `App/Gym Companion.html` (GC = its frame number).

| # | Feature | Replaced by | Why (who, when) | Screens |
|---|---|---|---|---|
| 2 | Logging weight and reps per set | Jod.ai sets every set, rep and weight; members tap a set when it's done | Jody is for beginners, who shouldn't type weights and reps; they follow the plan (user, 25 Nov) | GC 17, 19 |
| 3 | Trainer approval for each swap | Instant swaps; the alternatives and their weights are approved with the plan | "Impractical and time wasting" (user, 25 Nov) | GC 21 |
| 4 | Progress photos | Body scans: a DEXA or InBody report, kept encrypted, visible to the member and their trainer | A major privacy issue, since even Devpixel staff could see members' photos. Documents are fine (user, 25 Nov) | GC 31 |
| 5 | QR check-in | Location check at Start workout (100 m), against the gym's Google Maps link from the admin | A QR check is difficult, and the admin already has the gym's exact location (user, 25 Nov) | GC 12 |
| 6 | Rest timer between sets; running workout clock | Timer only on cardio | A timer between sets "is not helpful, makes no sense" (user, 25 Nov) | GC 17 |
| 7 | Long onboarding: weight ruler, goal, experience & schedule, limits | 3 steps: Body (with body-scan upload), Goal & schedule, Health check | Less user fatigue; focus on goals and availability (user, 25 Nov) | GC 04–07 |
| 8 | Trainer fills in every weight (PRD rule) | Jod.ai sets the weights; the trainer approves the plan | Jody decision (user, 25 Nov). Gym Companion keeps the PRD rule | GC 36 |
| 16 | Invites that expire after 48 hours, and the "Invite expired" screen (call the front desk for a new one) | A trainer, the owner or a manager adds the member's name and number; it stays valid until the member signs in or someone removes it. The invite shows who added them | "No need to expire it and their number is in the system once the manager or trainer puts it" (user, 27 Nov). Jody frame 06 removed | GC 01, 03 |

**#16, to bring it back:** expiry matters again if invites become links sent by SMS or WhatsApp that anyone could forward. Then the invited member sheet in the trainer app needs Renew, and the expired screen should point to the person who added them, not "the front desk".

## Not in GymJody yet

| # | Feature | Status | Screens |
|---|---|---|---|
| 9 | Trainer app pieces left out of Jody's trainer app: Today queue with "needs attention" reasons, logging check-ins (attention coverage), transfer or escalate a request, filling in weights from a baseline test | Jody's trainer app (26 Nov) covers the three jobs the user named: approve or rebuild plans, help requests, members. The rest can come later | GC 33, 34, 36, 38 |
| 10 | Owner console: attention dashboard, follow-ups, orientation, equipment, staff | Not redesigned for Jody yet | GC 39–43 |

## Designed in the Feature Bank (not in the app)

| # | Feature | Status | Screens |
|---|---|---|---|
| 29 | **Edit exercise order and Do later** (GymJody workout): drag today's exercises into another order; **Do later** in the exercise's ••• menu moves the one in progress to the end and opens the next, with Undo | **In GymJody since 4 Dec** (client list items 17–18, built as drawn: frames 20a, 20b, 30b, 30d). Designed first on 3 Dec. The product designer asked for it in the Feature Bank, not the app: "create a flow where the user can edit the workout exercise order, maybe say do later so that exercise is pushed to next" | `App/Feature Bank.html` section E: E0 working prototype, E1–E4 |

**#29, why:** on a busy gym floor the next machine is often taken; waiting wastes the session and skipping loses the exercise. **Rules as drawn:** Edit order sits beside "7 exercises" on the workout page and in the ••• menu; rows move by a drag handle; done exercises, the one in progress and the warm-up are locked; **Reset to plan order** appears once the order differs. Do later is the first item in the ••• menu ("Moves to the end of today's list"), opens the next exercise and shows "Leg Press moved to the end" with **Undo** for 5 seconds; it's off for the last exercise left. Like Swap, both lock once a set is done or the cardio timer starts. The plan itself doesn't change (same exercises, sets and weights); Jod.ai and the trainer see the order actually done. **To decide before building:** Do later to the end (drawn) or one place back; whether some orders should be blocked (a heavy compound lift after isolation work; coach / physio review); whether a changed order carries to the next time the workout comes round; whether Jod.ai should learn busy times and suggest an order.

## Replaced in GymJody on 4 Dec

| # | Feature | Replaced by | Why (who, when) | Screens |
|---|---|---|---|---|
| 31 | Onboarding **Days per week** as four tiles: 2 / 3 / 4 / 5 | A dropdown with 1 to 7 days | Client list item 12 ("replace the fixed day options with a days dropdown"); the product designer picked the dropdown over weekday chips and 1–7 tiles (4 Dec) | `git show 4170712:"App/Gym Jody.html"` frame 09 |

| 32 | Onboarding **Body values typed in the tiles** (height, weight, body fat, lean mass, fat mass, visceral fat), with a small **cm / ft** switch inside the Height tile (ft: two small inputs for feet and inches). Gender sat on its own at the top, above the scan | **A picker sheet** for every value: vertical scroll wheels, cm / ft or kg / lb at the top right (none for body fat), Save, and Clear for an optional value. Gender moved down beside height and weight | The product designer, the same day it was built (4 Dec): "What kind of shit design is this, male female randomly placed above the scanning button, and the ft cm thing is so small, how can someone possibly tap those toggle buttons, and the input is also so condensed. I think we should have a scroll selection pop-up on the modal sheet, top right corner have the toggle for the units, weight and height both same logic, vertical scroll", then "do same for the fields below like lean mass bf etc" | `App/Feature Bank.html` section G (`App/feature-bank/onboarding-height-typed.jpg`); never committed |

| 33 | **Report a problem: Problem / Feedback** as the first choice (chips, then two tiles the same day), with a different placeholder for Feedback ("What would make it better?") | An **Issue type** dropdown: App or technical issue, Gym issue, Trainer issue, Other. Feedback goes under Other | The product designer (4 Dec): "problem and feedback doesn't have to be like that. Maybe it can have a drop down to select issue type: app related technical issue, gym issue, trainer issues, other" | `App/feature-bank/report-problem-feedback.jpg` (the tile version); never committed |

| 34 | **Goal & schedule in mixed answer styles:** Main goal as emoji tiles (🏋️ 💪 🔥 🏃), Training so far as three tiles (New / Some / Experienced with < 3 months · 3–12 months · 1 year +), Days per week as a dropdown (1–7), Time per session as five small tiles (20 / 30 / 45 / 60 / Custom → scroller), Diet as chips | One style: tiles with a check ring (Main goal, Gym experience with None yet / Under 3 months / 3–12 months / Over a year, Diet) and two value tiles for Days per week and Time per session that open the scroll wheel | The product designer (4 Dec): "use better words for training so far, and even the option names are not good … 20 option doesn't feel common, and 4 buttons stuck together is not looking good … all questions have different format of answering, it looks so random"; picked tiles + wheel tiles over tiles everywhere | `App/feature-bank/goal-schedule-mixed.jpg` (frames 09, 09a, 09b); never committed |

| 35 | **Warning signs during exercise** in onboarding step 4: "During exercise, do you ever get any of these?" (chest pain or tightness, dizziness or fainting, unusual breathlessness, racing or irregular heartbeat, None of these); any of them showed "Your plan waits for a trainer check" and held the plan (No silent skip's trigger) | Step 4 keeps the coach note and gains "Share my health answers with Jod.ai and Coach Ravi" (required). The hold now comes from the health answers: prototype Heart condition | The product designer (4 Dec): "During exercise, do you ever get any of these? I told you to remove this" (on 3 Dec: "the 4 step in onboarding isn't really adding much value") | `App/feature-bank/onboarding-warning-signs.jpg` (frames 10c and 12a as they were); never committed |

| 36 | **Lactose intolerant** as an on/off row under the Diet tiles (onboarding) and in Settings → Diet, shown after the diet ("Pescatarian · lactose intolerant") | Nothing; only Pescatarian was added | Built at the product designer's request and removed minutes later (4 Dec): "remove the lactose option, just add pescatarian and keep the buttons consistent" | `App/feature-bank/diet-lactose-switch.jpg`; never committed |
| 37 | **Help request steps: Accept → On my way → Resolve.** The trainer accepted a request (the member saw "Ravi accepted your request"), tapped On my way ("Ravi is on the way"), then resolved it with an outcome; the member's sheet showed four timed steps (Sent · Accepted · On the way · Resolved); a request another trainer accepted showed as theirs with no actions (51a); "Not accepted yet" after 3 min | **Waiting → Resolve.** The trainer has one Resolve (one tap for spotting; pain and equipment still ask for the outcome); the member can Resolve (not pain) or Cancel; Message stays | Client list (4 Dec): "cut down the steps when a member asks for help during a workout"; the product designer: "no need for the steps, just show waiting and option to resolve for trainer, and resolve and cancel req for the user" | `App/feature-bank/help-accept-member.jpg` (29, 29a, 30), `App/feature-bank/help-accept-trainer.jpg` (50, 51, 51a); never committed |
| 38 | **Fitness assessment** consent on the screen before step 1 (required: "Your body, goals and health answers. Jod.ai builds your plan from them and Coach Ravi checks it.") | The share check on Before you start (step 4), where the answers are sent; Privacy & consent lists it as Health answers | The product designer agreed (4 Dec) to one consent where the health answers are sent, rather than two | `App/feature-bank/consent-fitness-assessment.jpg` (frames 05 and 38c as they were); never committed |
| 39 | **Trainer account sheet** opened by tapping your own photo in the trainer app's header: name, role, sign-in number, branch, today's shift, Log out | A **Profile** tab like the member app's Settings page (account card, then Metrics, Equipment, Notifications, Theme, Report a problem, Log out); the header photo is gone | The product designer (4 Dec): "trainer app needs to follow the pattern of the member app, the profile tab on the bottom nav bar would be better" | `App/feature-bank/trainer-account-sheet.jpg` (frames 43 and 43b as they were); never committed |
| 40 | **Your weights** on the member's Profile (each main exercise with its weight from the approved plan, a week-by-week sparkline and "Up from 30 kg") and the **Chest / Waist / Arms** table in cm under the body scan | Nothing; Profile keeps visits, stats, body weight and the body scan | The product designer (7 Dec): "remove the progress for particular exercises and also the measurement of body parts; keep those in the feature bank prototype" | `App/Feature Bank.html` section H, frames H1 and H2 (live on the 26 Nov copy of the app) |
| 41 | **4-week check-in** (Profile card "4-week check-in · Due Sun 6 Dec"): workouts, exercises rated and visits for 9–19 Nov, weight on a −/+ stepper (optional), body scan (optional), and How's your progress? / Enough help? / Any pain? pre-picked | A **check-in every 2 weeks**: a streak counter with each week's workouts, weight on the picker (required), body composition (optional), the same three questions unpicked; the week-4 one feeds Jod.ai's rebuild | The product designer (7 Dec): "an assessment progress indicator page, like a 2-week or 1-week check-in, where we show if they maintained the streak … then ask for their body assessment again"; picked every 2 weeks and a streak counter | `App/feature-bank/four-week-checkin.jpg` (frames 38 and 42 as they were) |

**#37, why it was built:** honest help status (PRD): the member knew someone had seen the request and who was coming, and two trainers didn't walk to the same member. **To bring it back:** if double trips or "is anyone coming?" become common, add a passive "Seen by Ravi" (shown when a trainer opens the request, no extra tap) before bringing back Accept.

**#35, why it was built:** a PAR-Q-style screen, so a member with chest pain or fainting during exercise talks to the trainer before Jod.ai builds a plan. **To bring it back:** if the coach / physio review says the conditions list isn't enough to catch members who need a doctor first, bring the four signs back as one more question at the end of Your health (not its own step), keeping the same hold.

**#34, to bring it back:** quick-pick time tiles are faster than a wheel when most members pick the same few lengths; if analytics show that, add 30 / 45 / 60 as tiles under the Time per session wheel tile rather than a row of five. The goal emoji could return inside the tiles if the page feels too plain.

**#33, to bring it back:** if feedback (ideas, praise) turns out to be common, add Feedback as a fifth issue type rather than a separate switch, so routing stays one list.

**#32, why it was built:** typed tiles were the Body step from 25 Nov (a scan fills them; without one the member types); client list item 11 then asked for a ft / cm toggle on height, and the first version put it inside the tile so the screen kept its shape. **Why it changed:** the 20px switch and 2-character inputs were too small to tap, and the typed tiles felt cramped. **To bring it back:** don't; if typing is ever wanted again (fast entry on a desktop, say), make it a full-size field in the sheet, not a switch in the tile.

**#31, to bring it back:** tiles are faster to tap than a dropdown; if 6 and 7 days turn out to be rare for beginners, tiles 1–5 would fit one row again. Picking the weekdays themselves (M T W T F S S) was offered and not chosen.

## Removed earlier (screens only in git history)

| # | Feature | Why | How to view |
|---|---|---|---|
| 11 | Trainers verify equipment; Draft states; member invites gated on 80% verified | Trainers have nothing to verify in their own gym, and half-done states leave gyms stuck. Our team now adds the full list in one go after a site visit (user, 24 Nov) | `git show 7c12734:"App/Gym Companion.html" > old.html` |
| 12 | Streaks and muscle recovery percentages (first mockup) | The PRD rules out recovery percentages and leaves out gamification. The muscle rings stayed, fed with logged sets | `git show c1f2756:"App/AI Gym App.html" > old.html` |

## Replaced or removed in the admin pilot

| # | Feature | Replaced by | Why (who, when) | Screens |
|---|---|---|---|---|
| 17 | Equipment search as a dropdown: suggestions under the field from the first letter (up to 8), ↑ ↓ and Enter to add, choosing an added item adds 1 to its quantity, "Add … as custom equipment" for gym-only rows; new rows went to the bottom of the table | The whole catalog listed and filtered in place, ticked items added together; Add equipment pop-up once a gym has equipment; new items at the top; New equipment joins the global catalog | The product designer (30 Nov 2026): "Now it's a search and the equipment add goes to the very bottom." At setup our team should see the whole knowledge base to pick from | `git show e45c2e2:"App/Platform Admin Pilot.html"`, frames 10 (step 3) and 13 (searching), plus the Equipment search card in the developer rules |
| 18 | Bars & plates card: toggle chips for the gym's bars (Olympic 20 kg, Women's 15 kg, EZ curl 10 kg, Trap bar) and plate sizes (1.25–25 kg), stored per gym | Removed | The product designer (30 Nov 2026): "No need to have the bar plates box at all." Built because plans and plate loading should use only the gym's own bars and plates (PRD rule "Only the gym's equipment") | `git show 965c254:"App/Platform Admin Pilot.html"`: frames 10 and 12, the prototype's equipment step, and the Toggle chip card in the developer rules |
| 19 | Paste a list: one item per line with a quantity before or after ("4 Treadmill", "Leg press x2"), a preview matching each line to the catalog, unmatched lines added as gym-only rows | Removed | The product designer (30 Nov 2026): "Remove paste list." With the whole catalog to tick, it mattered less | Same commit: the Paste a list button and pop-up in the prototype, and the rule in the Equipment developer rules |
| 20 | Gym QR download on the gym page (frame 11 and the prototype): a printable QR per branch | Removed | The product designer (30 Nov 2026): "qr not required." Members join by invite (phone and code), and Start workout checks location (#5), so nothing scans it | `git show 66575ee:"App/Platform Admin Pilot.html"`: the Gym QR row in frame 11 and the prototype's gym page |
| 21 | Equipment page as an editor (frame 12 until 1 Dec): Add a gym's step 3 card at 720px wide, every cell a field (name, type, qty, weights), a 36px photo thumb and × per row, Cancel / Save equipment at the bottom; leaving with changes was warned at log out | A full-width page you read first: Edit per row, saves as you go, × with Undo, a Description field | The product designer (1 Dec 2026): "time to redesign and improve this flow, we have been using the add gym flow … the photos icon … doesn't have to look like an input box … Give edit button in line." Built on 30 Nov by reusing the wizard's editor, so one component served both | Figma frame 12 (moves to Exploration · Admin after pilot at the next sync); `git show 8df315f:"App/Platform Admin Pilot.html"` |
| 42 | **"After pilot" block on the gym page** (frames 11 and 11a and the prototype until 7 Dec): a card under Details listing Plan & billing, Support access log and AI spend as locked | Removed; the gym page is in tabs (Overview · Members · Equipment · Trainers · Details) | The product designer (7 Dec 2026): "in the admin screen we need to remove the locked feature block." The sidebar's After pilot items (Leads, Plans & billing, Usage & analytics, Support access, Ops team) and the locked page (frame 14) stay | `git show f048d8a:"App/Platform Admin Pilot.html"`: frames 11 and 11a, and the prototype's gym page |
| 43 | **Point of contact** as its own person in Add a gym step 2 (Name, Email, Mobile, Alternate mobile, Same as owner), on the gym page's Details, and as the brand page's Contact column | Merged into **Manager** (added the same day from the live build's gym page): one person with Same as owner; Call contact, the brand page's column (now "Manager") and its search use the manager | The product designer (7 Dec 2026), asked whether Manager and Point of contact are the same person: "Yes merge" | `git show f048d8a:"App/Platform Admin Pilot.html"`: frames 08, 09, 11 and the prototype's step 2 |
| 44 | **Exercise video by YouTube / Vimeo link or upload** (admin Exercises, frames 16–16e, built and replaced 7 Dec): a Link / Upload switch in Add / Edit exercise; a YouTube or Vimeo link checked and previewed in a 16:9 player with Open, or an MP4 / MOV up to 100 MB played in the pop-up with Replace; × removed it and switching never dropped a video. The table showed each video's length on the thumb and its source under the name; the pop-up had two columns (fields, then the video) | One **Video link** field: no switch, no upload, no YouTube / Vimeo check; the form is one column; the table shows a play thumb or Add, with no length or source | The product designer (7 Dec 2026): "remove the option for YouTube and to upload video, we will buy an API or a library, only a link field is required, not upload." Built because the request asked for a video that "can be mapped or uploaded" | `App/Feature Bank.html` section I (screenshot, and a working copy of the admin at `App/feature-bank/exercise-library-link-upload.html`: open Exercises in the sidebar) |
| 45 | **Call contact** at the top right of every gym page (from the first admin draft, 24 Nov): in the prototype it showed the contact's name and number in a toast; since 7 Dec it used the manager | Removed; the header holds View only. The numbers stay as text on Overview → Contacts and the Details tab. The Issues report keeps its Call button | The product designer (7 Dec 2026): "why do you keep adding call contact to the gym details page, how will a person call the gym using their laptop." Asked which Call buttons go: gym page only | `git show f048d8a:"App/Platform Admin Pilot.html"`: frames 11, 11a and the prototype's gym page |
| 46 | **Ravi's card in the member's chat** (frame 37 until 8 Dec): under the "My Trainer" heading, a card with Ravi's photo, name, role (Strength & Conditioning) and "On shift until 10 PM", a **Call** button (a hand during a workout: "Call to my station" opened the help sheet; otherwise a phone that only showed "Calling Ravi…") and **Message** (jumped to the message bar) | The top bar: back · Ravi's photo (green dot on shift) and name · •••; no Call or Message | The product designer (8 Dec 2026): "that coach block … is taking too much space, all that info is not needed, rest can be in the top bar"; then "there is no call feature in the app anyway and we are anyway in the chat, so chat is not required" | `git show f048d8a:"App/Gym Jody.html"`: frame 37 and the prototype's Trainer tab |
| 47 | **Body scan, body composition and "Was Coach Ravi available" in the 2-week check-in** (frames 42g and 42b, 7–8 Dec): step 2 opened with Body measurements (optional): the Weight tile starting at the last logged weight ("Logged 16 Nov", "Today" once changed), **Upload InBody report** (PDF or photo; once added the scan showed with a check) and four composition tiles (Body fat, Lean mass, Fat mass, Visceral fat); then four questions, one of them **Was Coach Ravi available when you needed help?** (Always · Sometimes · Rarely; Rarely showed "Iron Temple will follow up with you", and the sent screen repeated it). Send was always on; the sent line listed weight, body fat and "scan added" | **What's your current weight?** (empty until set, the wheel from the last weight, shown as "Last 85.0 kg · 16 Nov"), then three questions (how the workouts felt, progress noticed, how the body felt); Send stays off until all four are answered; the sent line reads "Weight 84.6 kg · how the two weeks felt" | The product designer (8 Dec 2026): "ask current weight and then no need for that InBody scan portion, the 3 questions are enough, did the trainer respond not required. Here we are only taking info that the AI model requires to update the plan." Built because the check-in was first framed as a body assessment ("ask for their body assessment again", 7 Dec) and help status was a trust signal for the gym | `App/Feature Bank.html` section J (a screenshot of step 2, scrolled step 2 and the sent screen); a scan can still be uploaded from Profile (Upload new scan) |
| 48 | **The trainer's Plans list in tabs, and a review that opened on the profile** (frames 43, 44, 44a until 9 Dec): Plans had To review · Rebuilding · Approved chips with counts and "Oldest first"; one list held held plans, first plans and 4-week updates, each with the time waiting ("14 h"). Review plan opened on the member card with the onboarding profile, the health answers and the note, then Changes from vN, then a Checks card (flags last), then the plan | One list in three groups with counts (Injuries, New members, Check-ins), the next workout as each row's deadline, a Rebuilding tag in the row, Approved plans as a row at the bottom; each review opens on what needs the trainer (an injury's report, a check-in's answers, a new member's What to check, flags first) and the profile comes last | The product designer (9 Dec 2026): "the flow to review plans is very unclear", then "it should be onboarded new users separate, the check-in plan changes separate and one for reporting I am injured." Built 26 Nov around a single queue of plans to approve, before check-ins and injuries made the reasons differ | `App/Feature Bank.html` section K (a screenshot of the old Plans list, Arjun's review and Sneha's 4-week update) |
| 49 | **Days per week editable in Settings** (frames 38q, 38r, 9 Dec): the Schedule sheet had Days per week as seven number tiles (1–7) above Preferred days; a new number of days saved with "Saved · new plan once Coach Ravi approves" | Days per week is a locked settings row (a lock; a tap says "Change it at your 2-week check-in · Sun 22"); it changes in the 2-week check-in's new Your schedule section; Preferred days stay editable in Settings | The product designer (10 Dec): "the number of days on top, horizontally like the normal settings options, and that number should be locked … it can be changed when your 2-week assessment pop-up comes up." A new number of days means a new plan, which the check-in already feeds | `App/Feature Bank.html` section L (a screenshot of both sheets) |
| 50 | **Change on each plan row, and Instructions for Jod.ai in the corner** (trainer console, the first build on 29 Dec): the right column held the Profile and, under it, a card "Instructions for Jod.ai" (a 5-line box) with Rebuild plan. **Change** showed on a row's hover and added "Leg Press (Full Body A): " to the box with the cursor after it. Changed rows had an accent tint | **Edit plan**: a button beside Approve plan, and Edit on each workout, opening a side panel with Jod.ai in the Profile's place (the conversation, the box at the bottom, the whole plan or one workout). A changed row keeps its "was" values with no tint | The product designer (29 Dec 2026), with a screenshot of Lakshmi's plan: "The clicking on workout and it coming up on the Jod.ai box is not a straightforward UX. Also the box is in the corner. And why are the workouts highlighted like that … looks really bad", then "the AI chat/prompt should open like a side panel on the right" | Not kept: it lived for a few hours before the console was first committed. The product designer's screenshot shows it |
| 55 | **The safety tip under the exercise name** (frames 22, 22b–22e, 31 Dec): the first of the exercise's safety tips as a chip with a green shield and +N, under the name beside the station; a tap opened How to | Nothing in its place on the exercise screen: How to still lists every tip under Safety | The product designer (31 Dec 2026): "remove the instruction 1 liner, it is cluttering everything" | This file's 31 Dec entry; `App/GymJody.html` before this change: frame 22b in the working copy of 31 Dec (not committed) |
| 56 | **The Built for Iron Temple note on the workout page** (frame 20, 31 Dec and before): a card under Target muscles, a building icon and "Built for Iron Temple. Every exercise uses equipment at your gym. Jod.ai set the weights and reps; Coach Ravi approved them." | Nothing: the Approved badge over the exercise list says the trainer approved it, and the station on each row says it's at this gym | The product designer (31 Dec 2026, with a screenshot of it): "why is that even required, remove that" | `App/GymJody.html` at commit da8b300, frame 20 |
| 57 | **Start before a set** (frames 22, 22e, 22n, 31 Dec): the exercise opened with "Start Leg Press"; Start switched the stage from the map to the demo and showed Couldn’t complete and Set N done. The same day, every set opened with Start and Record set N side by side (`setOn`, `setSt`), so a set done as planned took two taps | **Record set N** and **Set N done** side by side on every set, with **Couldn’t complete** as a text button under them: one tap for a set as planned. The stage stays on the map until the first set is done or Demo is tapped | The product designer (31 Dec 2026): "before each set, show Set N done (main button) and Record set N side by side, with Couldn't complete as a smaller button under them … it needs to look good too right the screen is so busy"; on a "Begin set N" label: "this wont fit properly in the button" | `App/GymJody.html` at commit 64c1522 (the per-exercise Start), and the working copy of 31 Dec for the per-set one (not committed). To decide before bringing back: whether the demo should start on its own before set 1 |
| 58 | **Session length beside Start on the workout page** (frames 20h, 20i, 20j, 31 Dec): − 40 min + in a pill beside Start in the workout page's bottom bar, after Before you start; the list refitted as it changed | **Time today** as the last question on Before you start, with the outcome card saying what Jod.ai builds for it; the workout page opens already fitted, with Start alone (frame 17g) | The boss, via the product designer (31 Dec 2026): "the duration setting should be done in this step itself then the workout details that comes up that is generated based on the duration" | The working copy of 31 Dec (not committed); `App/GymJody.html` at commit 64c1522 has it |
| 54 | **Front and back muscle figures on the exercise screen** (frames 21–33, 25 Nov – 31 Dec): two small 2D bodies above the exercise card, the muscles it works lit in the accent (main and supporting alike), on a soft glow | The stage at the top: the gym map with the machine lit before Start, then the demo video. The library's videos show the muscles worked, so the figures repeat them. The placeholder demo lights the worked limb in lime | The product designer (31 Dec 2026): "if the demo video is there the 2d body structure image with muscle highlighted is not required, we are using the MoveIt library so they have videos with highlighted muscle groups" | `App/Feature Bank.html` section O (screenshot `App/feature-bank/exercise-muscle-figures.jpg`); `git show da8b300:App/GymJody.html`: frame 22 |
| 53 | **"How's your body today?" before a workout, as three options** (frames 17 and 18, 25 Nov – 31 Dec): right after Start, one question with three tiles: **Ready to train** (no pain, normal energy), **A bit sore or tired** ("Your plan stays the same"; a note: "Some soreness is normal. Tell Ravi if anything feels sharp") and **Pain or unusual symptoms** (sharp pain, dizziness, chest pain; red, held the workout with "Ask a trainer to come over", or Message Coach Ravi outside the gym). Start waited for a pick. Nothing it said changed the workout | **Before you start** with five sliders set by feel (Feeling, Sleep, Energy, Soreness, Stress), then **Are you sick?** and **Are you injured?** (optional); Jod.ai makes today lighter, holds the injured area's exercises, offers rest with a fever, and keeps the hold for dizziness, chest pain or a severe injury | The product designer (31 Dec 2026): "first thing would be how are you feeling, how was your sleep, soreness, energy, 5–6 parameters like that that are helpful to tweak the workout. Also ask are you sick and are you injured below, optional of course. Instead of buttons for the first question use a scroll bar so they can set by feel, not exact yes / no for everything" | `App/Feature Bank.html` section N (screenshot `App/feature-bank/body-check-three-options.jpg`); `git show da8b300:App/GymJody.html`: frames 17, 18 |
| 51 | **"How did it feel?" after every exercise** (frame 23, 25 Nov – 30 Dec): once an exercise was fully done (every set in full, or the cardio run to the end), a sheet asked Too easy / Just right / Hard, optional, with Skip; a short set or cardio stopped early moved straight on. Jod.ai used the ratings for the next 4-week plan and the trainer saw them | Nothing between exercises: finishing one goes to the next. One score for the whole workout at the end (How was your workout?, three faces, Skip). Rating an exercise stays on View summary (frame 23) | The product designer (30 Dec 2026): "need to remove friction after every exercise no need to ask the question." Built 25 Nov to gather as much data per exercise as possible for Jod.ai's plans | `App/Feature Bank.html` section A (screens and a working prototype on the 26 Nov copy); `git show ec97163:App/GymJody.html`: frame 23 |

**#17, to bring it back:** the dropdown suits adding one item at a time to a long list. If our team finds ticking slow for a few additions, the field could also take Enter to add the top match. Decide whether added items still go to the top.

**#18, to bring it back:** decide where plate sizes come from for weight steps and plate-loading hints (Jody shows a plate breakdown). A standard set (1.25–25 kg) may be enough. Ask whether women's or EZ bars change any plan.

**#19, to bring it back:** useful if site-visit lists arrive as text (WhatsApp, notes). Decide whether unmatched lines become New equipment (global) or gym-only rows.

**#21, to bring it back:** a whole-table editor is faster for a bulk pass, such as changing many quantities after a second site visit. If that's needed, an Edit all mode on the new page could turn every row into fields with one Save.

**#44, to bring it back:** decide who films the videos (Jody's How to says "Filmed at Iron Temple"), where uploads are stored and transcoded, whether YouTube or Vimeo links are allowed in a paid app, and whether a gym can add its own video over the bought library's.

**#47, to bring it back:** decide what Jod.ai actually uses from a scan (body fat or lean mass changing starting weights or goals?) before asking for one every two weeks; most members won't have a fresh InBody report that often. The trainer-availability question is a gym-quality signal, not plan input: if owners want it, ask it somewhere that reaches the owner (a monthly pulse, or Report a problem's Trainer issue) rather than in the plan check-in.

**#48, to bring it back:** a tab per status suits a trainer who reviews in batches; the groups suit one who works through what's due. If trainers want "everything I approved this week", the Approved row already holds it. A time-waiting sort only matters if plans are reviewed long before the first workout.

**#49, to bring it back:** only if members need to change days between check-ins (a new job, exams). Then a change outside the check-in should send the plan to Jod.ai and the trainer at once, and the trainer's Plans need a group for it (deferred 10 Dec).

**#50, to bring it back:** only the per-exercise shortcut, if trainers find typing exercise names slow. It would belong inside the panel, for example a click on a row while the panel is open names that exercise in the box, not as a button on every row feeding a box elsewhere. Don't bring back the tint: the "was" values already mark a changed row.

**#54, to bring it back:** only if a library video doesn't show the muscles (a gym's own filmed video, say) or the video can't load (no signal). Then show the figures in place of the video, not as well as it: the screen has room for one picture at the top.

**#51, to bring it back:** decide whether Jod.ai needs per-exercise data rather than one score a workout (it lowers a weight that felt hard for one exercise only). If it comes back, ask only for the exercises Jod.ai is unsure about (a new exercise, or a weight that just went up), not every one.

## Admin: after the pilot

| # | Feature | Where |
|---|---|---|
| 13 | Gym pipeline, detailed onboarding (legal and tax details, plans, agreements), provisioning | `App/Platform Admin.html`, frames L1–L5 |

The pilot admin shows these features locked: leads, plans and billing, legal and tax details, agreement tracking, multiple branches, usage, support access, ops team. Pricing stays out until PRD decision D-01 is signed off.

## Ideas, not built

| # | Idea | Notes |
|---|---|---|
| 14 | Equipment entry from the owner and trainer apps | Typed on the gym floor, with photos taken there |
| 52 | **A short, map-first onboarding** (the product designer's concept, 31 Dec; parked the same day) | Your gym is mapped (the 3D gym with stations) → an optional camera body scan or typed details → Almost there: goal and experience only → Building your plan with the map lighting up. Parked (the product designer: "here the examples have few, so you can park it for later"): ours keeps its four steps, whose Main goal already has the same four goals. The app took the map, the camera (height only, optional) and the session length. Before bringing it back: where schedule, diet, health answers and consent would go, and what holds a plan without health answers. Feature Bank section M, plus the concept's own screen in `App/feature-bank/gym-mapped-intro.html` |
| 15 | Roadmap features the PRD leaves out | Nutrition, gamification, payments/UPI renewals, WhatsApp, shop, referrals and more. See [ROADMAP.md](ROADMAP.md). Cut or deferred is still undecided |

The make-up set is part of #1.
