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

### 1. Sets & reps tracking and in-workout adjustment · Gym Jodi

**Status:** Parked on 26 Nov 2026. It's still in `App/Gym Jodi.html` and will be removed in the next phase.

**Screens**

| Where | Frames |
|---|---|
| `App/Feature Bank.html`, section A | Prototype A0 and frames A1–A7 |
| `App/Gym Jodi.html` (until removed) | 22–25 and 34 |
| Figma, Gym Jodi page | 19–22 and 31. Move them to Exploration when the feature leaves the app |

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

The code is `replan()` in Gym Jodi. A 0-rep save sets `skip: true`.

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
- Decide whether "How did it feel?" stays in Gym Jodi once this goes. Its "only after a full exercise" rule depends on Couldn't complete.
- Get the coach/physio review.

---

### 22. Live membership pass · Gym Jodi Add member

**Status:** Parked on 1 Dec 2026 at the product designer's request. Gym Jodi's Add member uses big type with no boxes; the pass lives only in the Feature Bank.

**Screens**

| Where | Frames |
|---|---|
| `App/Feature Bank.html`, section B | Prototype B0 and frames B1–B4 (name, phone, membership, member added) |

**What it is:** a dark membership pass at the top of every Add member step that fills in as the trainer answers: the name (with a caret), the phone number, the date range with its length, and the trainer. The confirmation showed the finished pass.

**Why it was built:** asked to make Add member "more futuristic" (1 Dec), I sketched three directions: this pass, big type with no boxes, and a timeline for the dates. The pass fills the empty space on the typing steps with the member's own data.

**Who changed it and why:** the product designer chose big type with no boxes for Gym Jodi and asked for the pass in the Feature Bank. I first merged both into the app by mistake; it was taken out the same day.

**Rules:** dark card in both themes, lit by the gym's accent, gym name top left. Empty lines are dimmed ("New member", "+91 ····· ·····", a dashed Start → End). The current step's line shows a caret; on the dates step the bar pulses. The badge says 1 / 3 / 6 / 12 months when the dates match one, otherwise N days ("Member" before dates). The footer names the trainer (the one who adds, or the owner's pick; "Trainer not set" until then) and "Valid till [end date]".

**Rejected variants:** none built. The third direction, a timeline for the dates (a glowing bar dragged or snapped to 1 / 3 / 6 / 12 months), was sketched only.

**To decide before bringing it back:** where else it shows (the member's own app as a membership card, the member record, the invited sheet); whether it still fits small phones with the keyboard up.

## Replaced in Gym Jodi on 1 Dec (screens in the Feature Bank)

| # | Feature | Replaced by | Why (who, when) | Screens |
|---|---|---|---|---|
| 23 | Add member as one form: name and phone (27 Nov), then Start date and End date side by side with the phone's own date picker, Trainer field for the owner | Steps: Name, Phone number, Membership (dates stacked, 1 / 3 / 6 / 12-month chips below), Trainer for the owner; the app's own calendar | The product designer (1 Dec): "have start and end date vertically … give option of months below … divide the name, phone number and dates into separate pages with the keyboard active; the calendar design needs to be the app style" | `App/Feature Bank.html` section C (`App/feature-bank/add-member-dates-side-by-side.jpg`); name-and-phone form: `git show 135e885:"App/Gym Jodi.html"` frames 57–58 |
| 24 | Add member steps with labelled bars ("Step 1 · Name", Add a gym style) and boxed fields | Big type with no boxes and thin glowing step segments with "1/3" | The product designer asked to make it "more futuristic" and picked big type from three sketched directions (1 Dec) | `App/Feature Bank.html` section C (`App/feature-bank/add-member-step-labels.jpg`) |
| 25 | Onboarding health check as "Right now, do you have…" / "How do you feel today?": No pain · Some stiffness or muscle soreness (amber when picked, 30 Nov) · Sharp pain or unusual symptoms (hold), under a flat list of body areas | "Your health": medical conditions, injuries or pain (head to toe, Recent or Long-term), warning signs during exercise (hold) | The product designer (1 Dec): "how are you feeling today is a bit weird in the onboarding, it's about the whole health of the user". Today's pain is asked in the pre-workout check | `git show cdb2e02:"App/Gym Jodi.html"` frames 10, 10a |
| 26 | Your trainer card on Home: Coach Ravi Kumar with the on-shift dot, "On shift until 10 PM", Next check-in Thu 26 Nov, and a Message link | Removed from Home; messaging is in the Trainer tab | The product designer (2 Dec): "remove message coach completely from this because that's done in the message tab too". The next check-in date only showed here; decide where it lives if it's needed | `git show cdb2e02:"App/Gym Jodi.html"` frame 13 (scroll down) |

## Simplified in Gym Jodi on 2 Dec (screens in the Feature Bank)

| # | Feature | Replaced by | Why (who, when) | Screens |
|---|---|---|---|---|
| 27 | Onboarding health check, each picked injury area marked **Recent** or **Long-term** (a two-way switch per area, listed under the areas); the trainer's plan review and member record showed "Shoulder (recent), Knee (long-term)", and the plan check read "Shoulder · recent" | The same three cards without the switch: the areas are listed as picked ("Shoulder, Knee, Left heel") | The product designer (2 Dec): "we need to refine the onboarding questions, there is too much complexity … remove the long term short term for now. Add the current flows to the feature bank" | `App/Feature Bank.html` section D (`App/feature-bank/health-check-recent-long-term.jpg`, frames 10, 10a, 10b, 10c as built 1 Dec) |

| 28 | Health check as three cards with pill chips, options grouped (Upper body / Back & hips / Legs; Heart & breathing / Hormones & metabolism / Other) and a small No / Yes switch beside each question | Goal & schedule's style: grey question labels, No / Yes tiles, one flat list of two-column tiles per question, Somewhere else last | The product designer (2 Dec): "why are you categorising the options, also the buttons are so small … it makes it look like only legs has the somewhere else option … the whole style looks like it's from another app" | `App/Feature Bank.html` section D (the same screenshot as #27 shows the grouped cards) |

**#28, why it was built:** groups were meant to make 11 areas read like a body rather than a jumble. **Why it changed:** a group label above "Somewhere else" tied it to Legs, the chips and switches were too small to tap, and cards with white-filled chips matched no other onboarding step. **To bring it back:** don't; if the list grows past about 12, consider a body diagram instead.

**#27, why it was built:** the user asked on 1 Dec to tell a chronic injury from a temporary one ("we don't consider chronic injury or temporary"), so Jod.ai could treat an old knee differently from last week's strain. **Thinking:** one switch per picked area, no default, so nothing is assumed. **To bring it back:** decide what each answer changes in the plan (the coach / physio review has to sign that off first); if it changes nothing, the trainer can ask in person.

The removed code (from `App/Gym Jodi.html`, 2 Dec), to restore it:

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

## Replaced in Gym Jodi (screens kept in Gym Companion)

Gym Jodi replaced these. Their screens still work in `App/Gym Companion.html` (GC = its frame number).

| # | Feature | Replaced by | Why (who, when) | Screens |
|---|---|---|---|---|
| 2 | Logging weight and reps per set | Jod.ai sets every set, rep and weight; members tap a set when it's done | Jodi is for beginners, who shouldn't type weights and reps; they follow the plan (user, 25 Nov) | GC 17, 19 |
| 3 | Trainer approval for each swap | Instant swaps; the alternatives and their weights are approved with the plan | "Impractical and time wasting" (user, 25 Nov) | GC 21 |
| 4 | Progress photos | Body scans: a DEXA or InBody report, kept encrypted, visible to the member and their trainer | A major privacy issue, since even Devpixel staff could see members' photos. Documents are fine (user, 25 Nov) | GC 31 |
| 5 | QR check-in | Location check at Start workout (100 m), against the gym's Google Maps link from the admin | A QR check is difficult, and the admin already has the gym's exact location (user, 25 Nov) | GC 12 |
| 6 | Rest timer between sets; running workout clock | Timer only on cardio | A timer between sets "is not helpful, makes no sense" (user, 25 Nov) | GC 17 |
| 7 | Long onboarding: weight ruler, goal, experience & schedule, limits | 3 steps: Body (with body-scan upload), Goal & schedule, Health check | Less user fatigue; focus on goals and availability (user, 25 Nov) | GC 04–07 |
| 8 | Trainer fills in every weight (PRD rule) | Jod.ai sets the weights; the trainer approves the plan | Jodi decision (user, 25 Nov). Gym Companion keeps the PRD rule | GC 36 |
| 16 | Invites that expire after 48 hours, and the "Invite expired" screen (call the front desk for a new one) | A trainer, the owner or a manager adds the member's name and number; it stays valid until the member signs in or someone removes it. The invite shows who added them | "No need to expire it and their number is in the system once the manager or trainer puts it" (user, 27 Nov). Jodi frame 06 removed | GC 01, 03 |

**#16, to bring it back:** expiry matters again if invites become links sent by SMS or WhatsApp that anyone could forward. Then the invited member sheet in the trainer app needs Renew, and the expired screen should point to the person who added them, not "the front desk".

## Not in Gym Jodi yet

| # | Feature | Status | Screens |
|---|---|---|---|
| 9 | Trainer app pieces left out of Jodi's trainer app: Today queue with "needs attention" reasons, logging check-ins (attention coverage), transfer or escalate a request, filling in weights from a baseline test | Jodi's trainer app (26 Nov) covers the three jobs the user named: approve or rebuild plans, help requests, members. The rest can come later | GC 33, 34, 36, 38 |
| 10 | Owner console: attention dashboard, follow-ups, orientation, equipment, staff | Not redesigned for Jodi yet | GC 39–43 |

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

**#17, to bring it back:** the dropdown suits adding one item at a time to a long list. If our team finds ticking slow for a few additions, the field could also take Enter to add the top match. Decide whether added items still go to the top.

**#18, to bring it back:** decide where plate sizes come from for weight steps and plate-loading hints (Jodi shows a plate breakdown). A standard set (1.25–25 kg) may be enough. Ask whether women's or EZ bars change any plan.

**#19, to bring it back:** useful if site-visit lists arrive as text (WhatsApp, notes). Decide whether unmatched lines become New equipment (global) or gym-only rows.

**#21, to bring it back:** a whole-table editor is faster for a bulk pass, such as changing many quantities after a second site visit. If that's needed, an Edit all mode on the new page could turn every row into fields with one Save.

## Admin: after the pilot

| # | Feature | Where |
|---|---|---|
| 13 | Gym pipeline, detailed onboarding (legal and tax details, plans, agreements), provisioning | `App/Platform Admin.html`, frames L1–L5 |

The pilot admin shows these features locked: leads, plans and billing, legal and tax details, agreement tracking, multiple branches, usage, support access, ops team. Pricing stays out until PRD decision D-01 is signed off.

## Ideas, not built

| # | Idea | Notes |
|---|---|---|
| 14 | Equipment entry from the owner and trainer apps | Typed on the gym floor, with photos taken there |
| 15 | Roadmap features the PRD leaves out | Nutrition, gamification, payments/UPI renewals, WhatsApp, shop, referrals and more. See [ROADMAP.md](ROADMAP.md). Cut or deferred is still undecided |

The make-up set is part of #1.
