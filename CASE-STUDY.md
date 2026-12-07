# Gym Jodi: case study source pack

Use this file to write a UX case study, a report or a portfolio piece about the product. It collects in one place what was designed, why each decision was made, how the work went, and what's still missing. It doesn't read like a finished case study; it's the material one is written from.

- **Last updated:** 30 Nov 2026.
- **Built from:** `CLAUDE.md` (decisions and reasons), `README.md` (what each screen does), `FEATURE-BANK.md` (what was cut and why), `ROADMAP.md` (planned features), the HTML prototypes in `App/`, and the git history.
- **Keep it current:** when a feature or decision lands, add it here too.
- **Before anything goes public,** read [Before you publish](#before-you-publish).

All names in the product (Arjun Reddy, Coach Ravi Kumar, Iron Temple Gym, Banjara Hills, Hyderabad) are sample data.

---

## At a glance

| | |
|---|---|
| Product | A B2B workout platform for independent gyms in India |
| Apps | Member app (Gym Jodi), trainer app with an owner and manager view, and an admin console for Devpixel's team |
| The idea | An AI coach (Jod.ai) builds each member's plan from the gym's own equipment. A trainer approves it. The member follows it on the gym floor, with a trainer one tap away |
| First audience | Beginners: people new to the gym who don't know what to do on the floor |
| Built by | Devpixel. Product design: [designer name]. Brief: the Director of Engineering's PRD |
| Dates | 19–30 Nov 2026, design and prototyping |
| Status | Interactive prototypes and a Figma design system. Not yet piloted |
| Size of work | Gym Jodi: 123 screens (78 member, 45 trainer and owner) plus a working prototype phone and 134 automated checks. Admin pilot: 17 screens, prototype and developer rules. Earlier PRD version: 43 screens. Figma: 153 tokens, 80+ components, 71 icons |

---

## The problem

Independent gyms in India sell memberships, but a new member walks onto a floor full of machines with no plan and no idea what weight to use. Trainers are shared between many members at once. Owners can't see whether members are being looked after.

**The brief.** The *Gym Companion PRD v1.0* (Director of Engineering, 23 Nov 2026) set out a member app, a trainer app and an owner console:
- An AI drafts each plan from the gym's equipment list.
- A trainer reviews it and sets every weight.
- The member follows it with a clear path to a human trainer.
- The owner sees whether that attention actually happened.

**What design added.** The PRD was the starting point. The product designer tested each rule against how a gym works on a normal evening, and built a simpler beginner app, Gym Jodi, on top of it. Most of this case study is about the gap between the brief and the practical first version.

---

## Who it's for

| Person | What they need | Where they meet the product |
|---|---|---|
| **Member** (beginner first) | Know exactly what to do today, at this gym, on these machines. Get help without feeling awkward. Stay safe if something hurts | Member app: sign in, onboarding, Home, workout, help, progress |
| **Trainer** | Approve plans quickly, answer help requests on the floor (spotting, pain, equipment) and know every member | Trainer app: Plans, Help, Members |
| **Owner or manager** | See every member and trainer, attendance, and who trains whom. Add members and move them between trainers | The same trainer app, with an owner view: Members, Trainers |
| **Devpixel's ops team** | Onboard a gym in one go after a site visit: details, location, equipment, trainers | Admin console (pilot) |

The product designer named the trainer's three jobs: approving AI plans (or sending instructions so the AI redoes them), answering help requests such as spotting, and a list of all members to check their info.

---

## Business approach: getting many gyms on board

The gym is the customer; members and trainers are the users. The product is designed so that signing up gym after gym is cheap for Devpixel and effortless for the owner. Pricing is not set yet (decision D-01 in the PRD).

**Why an owner says yes:**
- **Trainers go further.** Plan writing moves to Jod.ai, and the trainer approves and coaches on the floor. The same staff can look after more members.
- **The gym stays the brand.** Every gym gets its own branded app: its name, logo and accent colours come from one settings object. Members open their gym's app, not ours.
- **Plans fit the gym's own machines.** Plans, swaps and alternatives only use the equipment that gym has, which generic fitness apps can't do.
- **Visibility the owner never had.** Attendance from location-checked visits, each trainer's members and plans to review, and how fast help requests are resolved.
- **It fits how Indian gyms already work.** Members are added at the desk by phone number, sign in with an OTP, and diet is a single Veg / Eggetarian / Non-veg / Vegan tap.

**Why it scales across many gyms:**
- **Zero setup for the owner.** Devpixel's team onboards each gym in one go after one site visit. The gym goes live on a date, with no half-configured states.
- **No hardware.** Location comes from a Google Maps link, not QR codes, turnstiles or beacons.
- **Reusable data.** An equipment catalog (name, type, default weights, aliases), supplied by engineering and shared across gyms, makes each new gym's setup a pick-from-the-list job.
- **Chains and franchises from day one.** Brand + Branch, with franchisee owners per branch.
- **The machinery to grow is mapped.** The admin shows the after-pilot features locked: lead pipeline, plans and billing, legal and tax details, agreements, usage and support access.
- **Focus.** The product stays on the gym-floor training experience. Wearables and nutrition come through integrations rather than being built in-house (see What's next).

**How features are prioritised** (`ROADMAP.md`): member value, *gym value* ("does it help the gym keep members, earn more per member, or save trainer time? This is what makes gyms buy and renew"), and effort.

**To confirm before telling this story publicly:** pricing, the sales motion (who sells, and to whom), the pilot gyms, and whether "branded app" means a separate store listing per gym or one app with gym branding.

---

## Role and process

**Role:** [designer name], product designer. Owned the v1 product decisions, the UX and UI, the prototypes and the Figma system. [Add the team: engineering lead, PM, stakeholders.]

**How the work went:**
1. **First mockup and roadmap (19 Nov).** An early member app and a feature roadmap (P0–P2: nutrition, payments, WhatsApp and more), with a presentation.
2. **Build to the brief (24 Nov).** The PRD arrived. The mockup became *Gym Companion*: member app, trainer app, owner console, every screen labelled with its PRD screen ID. Plus the admin for onboarding gyms.
3. **Practical v1 (25 Nov onwards).** A separate beginner app, *Gym Jodi*. Every PRD rule went through three questions:
   - Who does this step in real life?
   - Is it needed?
   - What happens if it's left half done?

   Steps that added nothing were cut. The safety intent (pain holds, honest help status) was always kept.
4. **Stakeholder review.** Features that were cut or changed weren't deleted. They went into a *Feature Bank*: the reasoning, the rules, rejected variants, and the screens with a working prototype.
5. **Design system (26 Nov).** A Figma file with tokens, components, icons and the screens in dark and light mode.
6. **States audit (30 Nov).** A pass over every screen for missing states: errors, waiting, empty lists, confirmations, settings. 42 screens were added.

**How the prototypes work:**
- **One file per app.** Each prototype is a single HTML file with no build step.
- **Every screen in both themes.** Every screen is a labelled frame, and a toggle switches all of them between dark and light.
- **One shared phone.** The working prototype phone carries state across roles. Call a trainer as the member, switch to the trainer and accept it, then switch back: the member's request now shows Accepted.
- **Per-gym branding.** The gym's name, logo and accent colour live in one place, so each gym gets its own branded app.
- **Automated checks.** 134 checks click through the flows on every change.

---

## Timeline

| Date (2026) | What happened |
|---|---|
| 19 Nov | First member app mockup, feature roadmap and roadmap presentation |
| 23 Nov | Gym Companion PRD v1.0 received |
| 24 Nov | Gym Companion rebuilt to the PRD: member app, trainer app, owner console. Admin console for onboarding gyms: a pilot version and an after-pilot version |
| 25 Nov | Gym Jodi, the beginner app: location-checked Start, set-by-set workout, instant swaps, body scans instead of photos, 3-step onboarding, calmer pain states, and the AI builds the plan with weights |
| 26 Nov | Phone sign-in; trainer app for plans, help and members; Feature Bank (sets & reps tracking parked); admin gets brands and branches and email-code sign-in; Figma design system |
| 27 Nov | Calendar day views with swipe; Add member for trainers and managers; owner and manager view; invites stop expiring |
| 30 Nov | States audit (42 screens); log out and mid-workout confirmations; settings; staff sign-in; help history; moving members between trainers. Planned next: live gym occupancy, and wearable and nutrition integrations instead of in-house features |
| 4 Dec | Client list: supervised tag and safety tips on exercises, health answers to the AI, no silent skip when the AI holds a plan, height and weight on a scroll picker with a cm / ft and kg / lb switch, days 1–7, custom session length to 180 min, Mark all done, Do later and Edit order in the app, missed workouts done on the next visit, Report a problem with an issue type; Settings sheets with big tiles and a vertical Diet list; faster help requests (Waiting → Resolve); trainer app gains Messages (own members, live with the member chat) and a Profile tab with Metrics, Equipment, Notifications, Theme |

---

## Design principles

Each principle came from a correction or a decision during reviews.

1. **Practical v1 beats the PRD.** For every rule, ask who does it in real life, whether it's needed, and what happens if it's left half done. Keep the safety intent.
2. **Terse screens.** Labels, data and actions only. No sentences explaining rules, no "we", no qualifiers ("Optional · self-reported" became a **Log weight** button). Titles are nouns, buttons are verbs.
3. **Plain facts, not targets.** Show counts and dates ("3 · 2 live, 1 setting up"), not programme goals ("Day 11 of 45"). Every list is designed for 4, 40 and 400 rows. A cell with several items shows the first, then +N.
4. **Keep rich visuals, feed them honest data.** When a graphic broke a rule, its data was fixed and the graphic kept. Example: the muscle rings show the share of today's sets, not invented recovery percentages.
5. **Red is for pain only.** One red (#E5534B dark, #CF222E light), used as an accent on calm, neutral cards. Form errors and warnings are orange or amber. The single exception, by request, is Log out (and Delete account next to it).
6. **Honest status.** A help request says Sent until a trainer taps accept, then Accepted → On the way → Resolved, each with a time. If nobody accepts, it says so.
7. **Never trash a feature.** Cut features go to the Feature Bank with their reasoning and screens, so they can come back.
8. **No silent removals.** An existing feature is never removed or moved as part of a bigger change without its own yes.

---

## Thought process behind the features

Each feature below follows the same shape:
- **The question:** what we had to solve.
- **What we weighed:** the options and the tension between them.
- **What we chose:** and the trade-off we accepted.
- **Details that followed:** smaller choices that came out of it.

Frame numbers refer to `App/Gym Jodi.html`. Quotes are the product designer's words from design reviews, as recorded in `CLAUDE.md`.

### 1. Who writes the plan: the AI builds it, the trainer approves it
- **The question:** the brief had the AI draft a plan without weights, and the trainer fill in every weight. In a gym where one trainer looks after dozens of members, is that the right job for the trainer?
- **What we weighed:**
  - **Typing weights:** puts the trainer in charge of every number, but it's the slowest data entry in the product, done member by member.
  - **AI with no review:** fast, but no human is responsible for a beginner's first heavy set.
  - **A beginner choosing weights:** they don't know where to start, which is why they joined.
- **What we chose:** Jod.ai builds the whole plan, with every set, rep and weight (weights can differ per set), from the gym's own equipment. It restructures the plan every 4 weeks from progress and feedback. The trainer approves each version (11, 12, 43–49).
  - **Trade-off:** the trainer's control moves from writing to reviewing. We made reviewing fast and traceable to compensate (see 2).
- **Details that followed:**
  - **No early start:** members see "Plan in review" until approval, so nobody starts on an unapproved plan.
  - **The one rule that never moves:** the trainer never types a weight in Gym Jodi. Getting this wrong once in a review caused real frustration.

### 2. How a trainer changes a plan without typing numbers
- **The question:** if the trainer only reviews, how do they fix what's wrong?
- **What we weighed:**
  - **Editing numbers in place:** this brings back data entry and makes the AI's next version ignore the reasoning.
  - **Free-text comments only:** easy to write, but hard to act on reliably.
- **What we chose first (26 Nov):** structured inputs per exercise, plus free text. Lighter, Heavier, Fewer reps or More reps (Shorter or Longer for cardio), or Replace with an alternative the gym has, each with an optional note; once anything changed, Approve turned into **Request changes · N**.
- **What we changed (3 Dec):** **Approve or Regenerate**, where Regenerate is one paragraph for Jod.ai about the whole plan or any exercise in it (46). The product designer found the fixed inputs too narrow: one change per exercise couldn't say "heavier but fewer reps", and there was no way to say something about the whole plan without first picking an exercise. The paragraph is what a trainer would say out loud; the structure moved to the output, where **Changes from v1** quotes the instructions and then lists every exercise Jod.ai changed with its "was" values (47–49). The per-exercise version is in the Feature Bank (#30).
  - **Trade-off:** one more round trip, in exchange for an audit trail and a trainer who never edits numbers. Free text puts more weight on Jod.ai reading it correctly, so the changes list is how the trainer checks it before approving.
- **Details that followed:** the member sees "Being updated" while Jod.ai works (48). Approving applies the new weights to the member's workouts straight away.

### 3. Logging: members tap a set when it's done
- **The question:** the brief logged actual weight and reps for every set. Is that realistic for a beginner on the floor?
- **What we weighed:** detailed logs give Jod.ai the best data. But typing between sets is friction beginners abandon, and they often don't know what they lifted.
- **What we chose:** the plan already holds the reps and weights, so the member only taps a set when it's done. The current set is large and every set is listed (22).
- **Details that followed:**
  - **Undo:** an explicit small grey button. Tapping a done set never toggles it back, which was called *"broken"*.
  - **The current set:** shown with a green tint, with no badge or border.
  - **Rep colours:** orange is reserved for short reps ("32/36") and green for full reps ("36/36"). That gives members something to chase, and a hard day doesn't turn the screen orange.

**Built, then parked: sets & reps tracking.** We designed a full version to collect as much as possible for Jod.ai:
- **"Couldn't complete":** never "Fewer reps", which was rejected as an app talking down to the member. It opens an Apple-style number scroller that starts at plan − 1, where 0 means not done.
- **The next sets adjust:** a miss of 1–2 reps keeps the weight; a bigger miss makes the remaining sets about 10% lighter.
- **The member keeps going after a miss,** the way a trainer would coach it.
- **"How did it feel?"** appears only after a fully completed exercise.
- **Rejected along the way:** a number grid, a copy of the onboarding ruler, a live next-set preview, and a red pain link (*"looks horrible"*).

The manager felt it asked too much of beginners, so it was parked (26 Nov). It isn't lost: the rules, the variants, a designed-but-unbuilt make-up set and a working prototype are in the Feature Bank.
- **What we learned:** data collection has to earn its place in a beginner's workout.

### 4. Swaps that don't wait
- **The question:** the brief made every swap wait for trainer approval. What happens when the leg press is taken at 7 PM?
- **What we weighed:** safety (only approved alternatives) against flow (a member standing around waiting for a busy trainer).
- **What we chose:** the alternatives and their weights are approved with the plan, so the safety check happens once, in advance. A swap is then instant, and "Back to …" restores the original (27).
  - **Trade-off:** a slightly bigger review for the trainer, and no waiting on the floor. Per-swap approval was *"impractical and time wasting"*.
- **Details that followed:** swaps lock once a set is done or the cardio timer starts, so the workout record stays honest.

### 5. Progress without photos
- **The question:** the brief tracked progress with body photos. Who can see them?
- **What we weighed:** photos are motivating, but they're the most sensitive data the product could hold. Even Devpixel's own staff could have seen them.
- **What we chose:** body scans. Members upload a DEXA or InBody report (PDF or photo). The values fill the form and stay editable. The file is encrypted and visible only to the member and their trainer (07, 08, 40, 41).
  - **Trade-off:** less emotional than a photo, but more precise (body fat, lean mass, visceral fat) and private by design.
- **Details that followed:**
  - **Engineering rule:** encrypt the files at rest and build no admin or support view of them.
  - **Documents are fine:** only body photos were the concern.
  - **An unreadable report** offers Try another, and the file isn't kept (07b, 40b).

### 6. Knowing the member is at the gym, without QR codes
- **The question:** visits matter to the gym, and trainer help only makes sense on the floor. How do we know someone is there?
- **What we weighed:**
  - **QR codes:** need printing, placing and maintaining, and people scan them from photos.
  - **Background location:** precise, but invasive.
  - **Asking the member:** easy, but unverified.
- **What we chose:** one location check, at Start workout, against a 100 m radius around the gym. The gym's location comes from a Google Maps link our team enters in the admin.
  - **When it doesn't match** (or location is off), the app asks "Are you at Iron Temple?" (16, 16a) instead of blocking the member.
  - **Yes** counts the visit and logs a mismatch for review.
  - **No** means it isn't a visit, and the Trainer button is hidden, because no trainer can walk over (33a).
  - **Trade-off:** we trust the member at the margin. There's no hardware, no QR code and no tracking.

### 7. Help on the gym floor, with honest status
- **The question:** a beginner who asks for help and hears nothing stops asking. How do we make help feel safe to request?
- **What we weighed:** a floating help button was always visible, but it crowded the ••• button. Vague status ("A trainer will be with you soon") felt friendly, but it was untrue when nobody had seen the request.
- **What we chose:**
  - **The Trainer button:** sits in the exercise card's action row (How to · Swap · Trainer). It's the accent item, and it shows the live request status (22).
  - **Honest steps:** a request says Sent until a trainer taps accept, then Accepted → On the way → Resolved, each with a time (29–30a).
  - **The trainer's side:** Accept, On my way and Resolve (50–53).
- **The edge cases,** each told plainly:
  - **No trainer on shift:** the call options are off, and Message Coach Ravi leads (28a).
  - **Not accepted after 3 minutes:** the request says so, with Send again (29b).
  - **Another trainer accepted first:** both phones name that trainer (51a).
  - **On the trainer's other tabs:** a banner shows the new request until it's seen (54b).
- **Details that followed:** after resolving, the member answers "Did you get the help you needed?" (30a). Help history shows the gym who resolved each request and how long it took (50b).

### 8. Pain: stop one exercise, not the workout
- **The question:** what should happen when a member reports pain mid-workout?
- **What we weighed:** ending the whole workout is safe but heavy-handed. Ignoring it isn't an option.
- **What we chose:** only that exercise goes on hold, and a trainer is called automatically. The rest of the workout stays open (31, 32).
  - **Outcomes:** the trainer records one. Cleared in person lifts the hold, and the member's card says who cleared it (32a). Keep on hold today and Advised medical help keep it (32b).
- **Details that followed:**
  - **Red is for pain only,** used as an accent: the earlier pink-red and "too red" screens felt alarming. Hold boxes are neutral cards with a red icon.
  - **Soreness is amber,** because it's a warning and not pain (10a).
  - **Form errors** are orange.

### 9. Onboarding a beginner in four steps
- **The question:** how much do we need to know before the first plan, and how much can a beginner take before giving up?
- **What we chose:**
  1. **Body:** upload a body scan, then gender (Male / Female, added 3 Dec), height and weight (picked on a vertical scroll wheel with the unit switch at the top right, 4 Dec), plus optional body composition on the same wheel, on one screen. Separate scan and manual screens were pointless. Typing height in a small tile with a tiny cm / ft switch was hard to tap and cramped (product designer, 4 Dec).
  2. **Goal & schedule:** goal, experience, days per week, session length, and diet as one tap (Veg / Eggetarian / Non-veg / Vegan).
  3. **Health check:** injuries or problem areas (each Recent or Long-term until 2 Dec, when the product designer cut it as too much for onboarding; kept in the Feature Bank; the same day the screen was rebuilt in Goal & schedule's labels and tiles, without option groups, after "it looks like it's from another app" and "only legs has the somewhere else option"), medical conditions, and how the member feels today. Severe symptoms hold the plan until a trainer checks in (04–11). On 1 Dec the product designer asked for the chronic vs temporary distinction and a medical-conditions question, since a trainer plans very differently around a long-term knee problem, asthma or high blood pressure. A first pass listed body parts in no order and kept a "How do you feel today?" question; it was rejected. The rebuilt screen is about the member's health as a whole: conditions in groups, body areas head to toe with Somewhere else, Recent or Long-term per area, and warning signs during exercise that hold the plan. Today's pain moved to the pre-workout check, where it belongs.
  4. **Before you start** (split out on 2 Dec as During exercise): the four warning signs on their own screen, so the screening question isn't buried under the condition and injury lists; any of them holds the plan. On 3 Dec the product designer felt the step wasn't adding much on its own. Rather than drop the safety screening, it gained **"Anything your coach should know?"**, a free-text box for what no form asks (night shifts, an old surgery, nerves about machines). The trainer sees it quoted on plan review. On 4 Dec the product designer removed the warning-sign question and added a share consent under the note ("Share my health answers with Jod.ai and Coach Ravi"), required before Build my plan; the plan hold now comes from the health answers (prototype: Heart condition).
- **Trade-off:** fewer questions upfront. The 4-week check-in and the trainer fill in the rest over time. Four short screens instead of three: the product designer chose a separate step for the warning signs over one long screen. The step bar now matches Add member's glowing segments, so every stepped form in the app shows progress the same way.

### 10. Who gets an account: the gym adds members
- **The question:** how does a member get into a gym's app, and how do we stop strangers signing up?
- **What we chose:**
  - **Gym staff add members:** a trainer, the owner or a manager registers name and phone (57). Don't add fields without a reason.
  - **Membership dates (1 Dec):** the product designer added Start date and End date to Add member, so the app knows each member's term from day one. Start defaults to today and both are required. The same day, the product designer asked for the rest of the loop: 1 / 3 / 6 / 12-month length chips (Indian gyms mostly sell those), an Ending soon notice for the member at 7 days, Ending soon and Ended filters for staff, a Membership card on the member record, and Renew. An ended membership stops Start workout but keeps the member's history, so lapsed members have a reason to renew without losing anything.
  - **Add member became steps (1 Dec):** with dates added, one form got long. It's now Name → Phone → Membership (→ Trainer for owners), with the keyboard shown on the typing steps and an in-app calendar instead of the system date picker. Asked to make it "more futuristic", the product designer chose big type with no boxes from three sketched directions for the app, and kept a second one, a live membership pass that fills in as each step is answered, in the Feature Bank. Buttons stay off until a step has something in it.
  - **Phone sign-in:** the member signs in with +91 and a 6-digit code. Three outcomes: invited, member, or "This number isn't linked to a gym" (01–05).
  - **Trainer assignment:** a trainer who adds a member becomes their trainer. The owner or a manager picks one and can change it later.
  - **No invite expiry:** an invite that expired after 48 hours only sent people back to the desk. The number is in the system once staff add it.
- **Details that followed:**
  - **Duplicates:** a number that's already a member or already invited is caught on save (58).
  - **Wrong codes:** a wrong code shows the tries left, and three lock the code step for 15 minutes (02a, 02b).

### 11. Time on the floor: a timer only for cardio
- **The question:** gym apps usually run a rest timer and a workout clock. Do beginners need them?
- **What we chose:** only cardio gets a countdown, with pause and done (21). A rest timer between sets was *"pointless"*, and a running clock adds pressure without helping. Total time appears only in the summary.

### 12. Seeing the week: a calendar on Home
- **The question:** members asked "what did I do on Monday, and what's on Saturday?"
- **What we chose:** a week strip on Home where every day can be tapped. Each kind of day has its own card (14a–14h):
  - **Done:** time, exercises and ratings, plus a read-only summary.
  - **Rest:** the plan's note and the next workout.
  - **Upcoming:** what's planned, with no Start.
  - **Missed:** a ring dot and a dimmed figure.
- **Details that followed:**
  - **Start only on today's card,** so nobody starts the wrong day.
  - **Swipe** for other weeks, with ‹ › arrows as the non-swipe alternative.
  - **A Today button was built, then removed** at the product designer's request.
  - **A missed day doesn't reschedule the plan** (still an open question).

### 13. Owners: oversight, not approval
- **The question:** owners want to see everything. Should they also approve plans and answer help requests?
- **What we chose:** owners and managers get **Members** (each with their trainer) and **Trainers** (each with their members).
  - **The member record** adds the trainer with Change, the plan read-only, and the attendance calendar (62–68).
  - **Plans and Help stay with trainers,** who are the ones on the floor.
- **Details that followed:**
  - **Moving members:** a trainer's page has Move members, which turns the list into a selection (or Select all, for someone leaving) before picking the new trainer (66b, 66c). The first version moved everyone; selecting came from review.
  - **Adding members:** next to it, Add members pulls members from other trainers into this one (66d). The list is grouped by current trainer, each group showing its count, with Select all per group and a search. The bar says where the selection comes from ("From Ravi 2 · Imran 1").
    - **What the research found:** desk research showed platforms usually start from one member at a time. None of the pages read start from the trainer, or show the current trainer in the selection list. So Gym Jodi offers all three paths (member, source trainer, destination trainer), and the grouping is flagged for a test with owners (research/2026-11-30-assigning-members-to-trainers.md).
  - **Removing a trainer:** the product designer set one rule: no member is ever without a trainer. Remove trainer on a trainer with members opens "Move members first", which starts the same Move members screen with everyone selected. When the last member has moved, the removal confirmation opens. One rule, and no new screens: the removal reuses a flow owners already know (66e–66g).
  - **Adding a trainer:** once owners could remove trainers, they needed to add them too. Add trainer copies Add member: name and phone only, duplicates caught. The confirmation offers Add members, so a new trainer gets members in the next tap (65a–65c).
    - **Kept out on purpose:** shifts (not decided yet) and adding managers, which stays with Devpixel's team in the admin.
  - **Sample avatar colour:** changed so it doesn't sit orange-on-orange next to the Add button.

### 14. Protecting what can be lost
- **The question:** which actions can lose a member's work?
- **What we chose:** we listed every action that can end a workout and found two:
  - **Logging out during a workout:** "You're in the middle of a workout", with Continue workout or Finish and log out (38b).
  - **Finishing with exercises left:** "Finish workout?" (30c).

  ✕ on an exercise only minimises the workout, so it doesn't ask (22a). Log out asks first everywhere (38a, 43b).
- **Why it matters:** a confirmation on every action trains people to tap through them. Confirming only the actions that lose work keeps them meaningful.

### 15. Copy, numbers and lists that survive real gyms
- **The question:** a gym can have 4 members or 400. How do screens stay honest and readable at both sizes?
- **What we chose:**
  - **Terse copy:** labels, data and actions only; no explaining sentences, no "we".
  - **Plain facts, not targets:** "3 · 2 live, 1 setting up", not "3 of 3 · target reached".
  - **Lists for 4, 40 and 400 rows:** summary boxes never name individual items, and a cell with several items shows the first, then +N.
  - **Filters count from the list itself.**
  - **Empty lists say so** (43a, 50a, 54a).

### 16. Finding the gaps: the states audit
- **The question:** happy paths look finished in a prototype. What happens when things go wrong, take a while, or are empty?
- **What we did:** a systematic pass over every screen. It found three groups:
  - **13 states the prototype already had,** but no screen showed.
  - **17 member states never designed:** errors, waiting, settings.
  - **8 trainer and owner states.**

  With the confirmations and selection that came out of review, that made 42 new screens, all checked in dark and light, with automated checks for each flow.

### 17. Setting up a gym in one go (admin)
- **The question:** how do we get a gym live without asking a busy owner to configure software?
- **What we chose:**
  - **One visit:** Devpixel's team sets the gym up in one go after a site visit: details and the Maps link, the equipment list (picked from the catalog), and the trainers.
  - **No half-done states:** no "3 of 12 verified", and trainers don't verify equipment.
  - **Brand + Branch from the first gym:** so chains and franchises need no migration later.
- **Details that followed:**
  - **After-pilot features shown locked:** leads, billing, agreements and usage appear locked in the admin, so the roadmap is visible and unlocking one is a state change.
  - **A lesson about tabs:** replacing the gyms list with brand rows was rejected, so Brands became a separate tab next to Gyms.
  - **Adding equipment (30 Nov):** the search-with-dropdown added items one at a time, to the bottom of the table.
    - **At setup:** the whole catalog is now shown (grouped by type) and filtered as you type, so our team ticks what they saw on the site visit and adds it in one go.
    - **Later additions:** they come through an Add equipment pop-up and land at the top.
    - **Gaps in the catalog:** anything missing is created as New equipment with name, form cues, primary muscles and an AI description. It joins the global catalog, so the next gym finds it. The catalog gets better with every gym onboarded.
    - **Log out (1 Dec):** the admin had no way to log out. It now follows the member app's pattern (ask first, red text), and warns when a half-entered gym would be lost, the admin's version of the mid-workout guard.
    - **Equipment page (1 Dec):** the gym's Equipment page had reused the Add a gym step: a narrow card with a field in every cell and a Save button at the bottom. People mostly read that page, so it now uses the full width, shows each machine as plain text with a bigger photo, and edits one row at a time (Edit → fields → Save). A Description field was added. Changes save as they're made, with Undo for removals. The gym page's setup rows also open their flow from anywhere on the row.
    - **Photos:** a bulk Upload photos button gave photos to machines in list order, so a photo could land on the wrong machine. File names can't fix that, because the team takes photos on a phone. It was removed. Each machine now takes up to 3 photos on its own row, and the card header shows the item count and how many have no photo.

---

---

## Research and evidence

**Desk research only so far.** No primary research (with real members, trainers or owners) has been run yet. Most decisions above come from the brief, from domain review, and from the product designer's judgment in design reviews. Say so plainly in any public piece, rather than implying user research.

From 30 Nov, studies are logged in `research/` (see `research/README.md`) by the `ux-research` skill. When a study is done, add it here:
- a short summary
- the key numbers and quotes
- a link to the file
- whether it's **secondary** (desk research on the market) or **primary** (with real members, trainers or owners)

| Date | Study | Type | What it showed | Decision it informed |
|---|---|---|---|---|
| 30 Nov 2026 | [Assigning members to trainers](research/2026-11-30-assigning-members-to-trainers.md) | Secondary | Platforms we read (TrueCoach, PushPress, Everfit) assign one member at a time, from the member. Some (Exercise.com, HubFit) offer checkbox bulk actions. None start from the trainer's page or show the current trainer in the list | Kept Change on the member record; added Add members on the trainer's page next to Move members; grouping by trainer to test with owners |

---

## Feature inventory

### Member app: Gym Jodi (78 frames)
- **Sign in and onboarding:**
  - phone and code, wrong code and lockout, number not linked
  - Invite & verify, consent
  - Body (with scan upload, reading and unreadable states)
  - Goal & schedule, Health check, Before you start (a note for the coach, the share consent)
  - Plan being built, Plan in review, Plan ready
- **Home:**
  - today's workout
  - a week strip with done, rest, upcoming and missed days, swipeable to other weeks
  - rest day as today, workout in progress, workout done
  - Up next (the next workout) under today's card; below them a separate week summary panel (training programme, workouts, visits, muscle rings) that follows the week picked in the strip (2 Dec: the user asked to separate the week's summary from today; the trainer card left Home, since the Trainer tab does that job). Same day: the panel's type moved up the scale (headings 16, body 15) after the user found it too small, and its title became sticky: pinned under the header, the panel drops its raised look and joins the screen, modelled on the scroll behaviour of a fleet app the user shared. The panel title stays the week's name (This week / Last week), judged the practical label over coined names, and was lightened to 600 and aligned with the text inside the cards. Swiping the strip to change weeks wasn't obvious, so the title gained ‹ date range › arrows, and once it pins the week strip folds away. The secondary grey in dark mode was raised from #9A9A9A to #B4B4B4 (5.5:1 to 7.5:1 on cards) after the product designer said it read like disabled text
- **In the gym:**
  - "You're at Iron Temple" prompt, location check, body check before starting
  - cardio timer, strength sets, How to, Swap, the Trainer action
  - pain report and hold, cleared and kept-on-hold outcomes
  - offline saving
  - ••• menu, Finish workout, the summary (complete or saved early)
- **Help:** get help (and the no-trainer-on-shift version), sent, not accepted yet, accepted, on the way, resolved with "Did you get the help you needed?"
- **Jod.ai and trainer chat:** gym-specific answers with sources, a daily-limit fallback, chat with the trainer.
- **Profile** (the tab was called Progress until 2 Dec):
  - visits calendar, weights over time
  - Log weight (one entry a day)
  - body scans with reports, 4-week check-in
- **Settings** (its own page behind the gear on Profile since 2 Dec; Theme added the same day):
  - Privacy & consent: consents with dates, location toggle, who can open scans, Delete account
  - Notifications, Units, Diet, My gym
  - Log out

### Trainer app (28 frames)
- **Plans:**
  - a queue with filters and counts
  - plan review with the member's onboarding facts, automatic checks, and every exercise of both workouts with sets, reps and weights
  - a 4-week update that shows each of Jod.ai's changes with its reason (3 Dec)
  - Regenerate with a paragraph of instructions (3 Dec; replaced per-exercise changes), Jod.ai rebuilding, v2 with changes from v1
  - empty state
- **Help:**
  - open requests (yours and those another trainer accepted)
  - Accept, On my way, Resolve with outcomes
  - taken by another trainer, a new-request banner on other tabs
  - history by day with who resolved each request and how long it took, empty state
- **Members:**
  - every member, with search and filters (All, Mine, In the gym, Review, Invited)
  - the member record: profile, plan, body scans, workouts, help history, attendance
  - Add member, number in use, member added, invited member (edit, remove), no-results state
- **Account:** your photo opens the account (sign-in number, branch, shift) with Log out.

### Owner and manager view (17 frames)
- **Members:** every member with their trainer; Add member with a trainer picker.
- **Trainers:** each trainer with member count and plans to review; a trainer's page (including one who's off today); Add trainer (name and phone, then Add members).
- **Member record:** trainer with Change, plan read-only, attendance calendar.
- **Moving members:** on a trainer's page, Move members (select some or all, pick a trainer) and Add members (members from other trainers, grouped by their current trainer, with search). Remove trainer only once they have no members: Move members first starts the same move flow.

### Admin console: pilot (17 frames, prototype and developer rules)
- **Sign in:** team email and a 6-digit code.
- **Gyms:** the Gyms tab (every gym, filters, search) and the Brands tab (each brand, its branches, owner, members); a brand page.
- **Add a gym:** a 3-step wizard (details including the Google Maps link, contacts, setup). Brand and branch are always asked.
- **Equipment:** the whole catalog to tick at setup (search filters it), an Add equipment pop-up later, new items at the top, and New equipment for items not in the catalog (name, form cues, primary muscles, AI description). Up to 3 photos per machine, added on its row.
- **Gym setup:** done by Devpixel in one go after a site visit (details and logo, equipment, trainers). Equipment is picked from the whole catalog list.
- **After-pilot features:** shown locked (leads, billing, agreements, usage, support access).
- **Developer rules:** every component state, validation message and token.

### Earlier version: Gym Companion (43 frames)
Built to the PRD as written: the trainer sets every weight, swaps wait for approval, progress photos, QR check-in, rest timer, and an owner console with an attention dashboard. Kept as the reference for what changed.

---

## Edge cases and states

On 30 Nov every screen was checked against the states it can be in. The audit found three groups:

| Group | What | Screens |
|---|---|---|
| 1. Built but never shown | States the prototype already had: scan reading, soreness, location off, workout in progress, help accepted and resolved, the ••• menu, not at the gym, workout done, empty trainer lists | 13 |
| 2. Member states not designed | Sign-in code errors, unreadable scan, plan ready, rest day as today, no trainer on shift, not accepted yet, pain outcomes, finished early, every settings row | 17 |
| 3. Trainer and owner states | Staff sign-in and account, new-request banner, taken by another trainer, help history, member record with a plan to review or a hold, a trainer off today, moving members | 8 |

Review feedback in the same pass added 4 more: the log out and mid-workout confirmations (38a, 38b, 30c), and selecting which members to move (66c, which turned 66b into the selection step). 42 screens in all.

---

## What changed and what was cut

Features weren't deleted. Each one is recorded in `FEATURE-BANK.md`, and its screens are kept in `App/Feature Bank.html` or in Gym Companion.

| Feature | What replaced it | Why |
|---|---|---|
| Sets & reps tracking, rep scroller, adjusted weights | Parked (tap a set when done) | Asks too much of beginners (manager, 26 Nov) |
| Logging weight and reps | Jod.ai sets every set, rep and weight | Beginners shouldn't type weights |
| Trainer approval per swap | Instant swaps, approved with the plan | Impractical and time wasting |
| Progress photos | Body scans (DEXA or InBody) | Privacy |
| QR check-in | Location check at Start | QR is hard to run; the admin already has the location |
| Rest timer, workout clock | Timer only on cardio | Not helpful for beginners |
| Long onboarding (weight ruler, separate steps) | 4 short steps | Less fatigue |
| Trainer fills in every weight | AI sets weights, trainer approves | Trainer time |
| Invites that expire after 48 hours | No expiry | The number is in the system once the gym adds it |
| Today queue, check-in logging, transfer or escalate (trainer) | Not in Gym Jodi yet | Focus on the trainer's three jobs |
| Streaks, recovery percentages | Muscle rings with honest data | The PRD rules out recovery percentages |
| Days per week as 2 / 3 / 4 / 5 tiles | A dropdown, 1–7 days | Client list item 12 (4 Dec) |
| Warning signs during exercise in onboarding (chest pain, dizziness, breathlessness, racing heartbeat; any held the plan) | A share consent on Before you start; the hold comes from the health answers | The product designer wanted it removed (4 Dec) |
| Goal & schedule with five answer styles (emoji tiles, three tiles, a dropdown, five small time tiles, chips) | One style: 2-column tiles with a check ring, and two value tiles that open the scroll wheel | "All questions have different format of answering, it looks so random"; 20 min wasn't common (product designer, 4 Dec) |
| Body values typed in small tiles (height with a tiny cm / ft switch) | A picker sheet with a vertical wheel for every value; cm / ft and kg / lb at the top right | Too small to tap, cramped inputs (product designer, 4 Dec) |
| Per-exercise changes in plan review (one fixed change per exercise, Request changes · N) | Approve or Regenerate with one paragraph for Jod.ai | One change at a time couldn't say "heavier but fewer reps" or anything about the whole plan (product designer, 3 Dec) |

**Rejected along the way** (from the Feature Bank):
- **For Couldn't complete:** a number grid, a copy of the onboarding ruler, a live "next set" preview, and a red pain link (*"looks horrible"*).
- **Moving How to and Swap into a ••• menu** as part of a "cleanup". Rejected, and the source of the no-silent-removals rule.

---

## Design system

- **Themes:** dark and light. Every colour is a token, so the theme is one class swap.
- **Per-gym branding:** the gym's name, logo and accent colours are one object. Iron Temple uses lime #D7F45B (dark) and orange #FF6B35 (light).
- **Colour roles:**
  - background #121212 (dark) and #F5F5F7 (light)
  - success green #3DDC84
  - warning orange/amber #FF9F43
  - pain red #E5534B (dark) and #CF222E (light), used as an accent only
- **Type and shape:**
  - Inter; 800 for titles, 700 for stats
  - 24px card radius, 44px round icon buttons, 8pt grid
- **Icons and visuals:**
  - Lucide icons (open source, 1.75 stroke), plus custom dumbbell and play/pause icons
  - exercise visuals are SVG body figures with the target muscles highlighted, with no photos of people
- **Figma** (file "Gym"):
  - 153 variables: primitives, colour (dark and light modes), spacing, radius, size
  - 25 text styles, 6 effect styles, 71 icons
  - 55 mobile, 7 trainer and 20 desktop components
  - the Gym Jodi screens in dark and light, and the admin pilot
- **Accessibility details:** icon-only buttons have labels (for example "Add member"). Text inside graphics avoids contrast-poor colours: the check on amber is dark, and warnings in light mode use a darker orange.

---

## Deliverables

| File | What it is |
|---|---|
| `App/Gym Jodi.html` | The member app, trainer app and owner view: 123 frames plus the working prototype phone, dark and light |
| `App/Platform Admin Pilot.html` | Admin console for the pilot: prototype, developer rules, reference screens |
| `App/Platform Admin.html` | Admin after the pilot (reference) |
| `App/Gym Companion.html` | The PRD version (reference) |
| `App/Feature Bank.html` + `FEATURE-BANK.md` | Cut and changed features with screens and a working prototype |
| `ROADMAP.md`, `Roadmap Presentation.html` | Early feature roadmap (P0–P2) |
| Figma file "Gym" | Design system and screens |
| `README.md`, `CLAUDE.md` | What every screen does; every decision with who made it and why |

---

## Outcomes

**Nothing has been measured yet.** The product is at prototype stage and hasn't been piloted, so this is no place for invented numbers.

**What can be said today:**
- **Scope:** 123 screens in Gym Jodi, covering every role. Each screen exists in dark and light mode and has its error, waiting, empty and confirmation states.
- **Fewer steps:** removed for each role, compared with the brief:
  - the trainer never types a weight
  - the member never logs
  - onboarding is 4 short steps
  - swaps don't wait
- **Privacy by design:** no body photos; scan reports are encrypted and visible only to the member and their trainer. There's no background location tracking.
- **Work kept, not lost:** every cut feature can come back with its reasoning.

**Worth measuring in the pilot.** The prototype already records most of these:
- **Plans:** time from plan built to approved, and the share approved without changes.
- **Help:** time from Sent to Accepted to Resolved, the share with no reply within 3 minutes, and the share answered "Yes" to "Did you get the help you needed?".
- **Visits and workouts:** visits per week against the plan, completed against saved-early workouts, and the location mismatch rate.
- **Safety:** pain reports and their outcomes.
- **Onboarding:** completion rate, and the share who upload a body scan.
- **Swaps:** swaps per workout, and which exercises get swapped most.

---

## What's next: planned features and the thinking behind them

Two features the product designer added to the plan on 30 Nov. Neither is designed or built yet. The full write-ups, with open questions, are in `ROADMAP.md` (#21 and #17).

### Edit exercise order and Do later (designed in the Feature Bank, 3 Dec)
- **The idea:** when the next machine is taken, let the member change today's order, or push the exercise they're on to the end with Do later and come back to it.
- **As drawn:** Edit order on the workout page and in the exercise's ••• menu (drag by a handle; done exercises, the one in progress and the warm-up stay put; Reset to plan order). Do later moves the current exercise to the end, opens the next and offers Undo. The plan itself doesn't change.
- **Open:** to the end or one place back; whether a coach should block some orders; whether a changed order carries over; whether the AI could suggest an order from busy times (ties in with live occupancy below). Screens and a working prototype: `App/Feature Bank.html` section E.

### Live gym occupancy: how busy is the gym right now
- **The idea:** "Since we have the info of the number of members in the gym through location, we can give all users that number so they know how busy or empty the gym is. This is really useful for spreading people across the whole day."
- **Where the data comes from:** the location check at Start workout already records arrivals. There's no background tracking, so departures have to be estimated:
  - **Finish tapped:** that's when the member left.
  - **No Finish** (they didn't follow the workout properly): assume they left 1–1.5 hours after starting. One refinement to consider: the plan's session length plus a buffer, capped at 90 minutes.
- **What we're weighing:**
  - **The number counts app users only.** Members who don't use the app, or don't tap Start, aren't counted, so a raw "12 in the gym" can undercount badly early on.
  - **Decided: a level, not a number.** Members see Quiet / Usual / Busy, compared with the gym's own usual pattern. The data is approximate: only app users are counted, and departures are estimated. A level stays honest with approximate data where a headcount ("12 people") would mislead. In the product designer's words: "with level we can get away with approx."
  - **The real goal is planning, not just now.** A "usually" chart by hour and weekday, built from the last few weeks of visits, tells a member when to come tomorrow.
  - **Privacy:** aggregate counts only, never names, and still no background tracking. Hide the meter while there isn't enough data to be honest.
  - **The owner:**
    - the same pattern helps plan trainer shifts (an open question already)
    - some owners may not want "empty" shown publicly, so this may need a per-gym switch
  - **Out of scope:** machine-level "free now" claims. The PRD rules those out without a real occupancy signal.
- **Business value:** spreading members across the day lets a gym serve more members in the same space. That's capacity, which owners pay for.

### Health devices and nutrition apps: integrate, don't build
- **The idea:** connect wearables (Amazfit, Fitbit, Garmin and similar) and, later, nutrition apps, "so that our app doesn't spread too thin and focus is on training… we can focus on the gym experience and improving it."
- **Build vs integrate:** members already track food and steps in apps they like. Building our own food logging or wearable features would dilute a product whose edge is the gym floor. Integrations bring in the useful signal and send our workouts out.
- **What we're weighing:**
  - **Reach first:** start with Apple Health (iOS) and Google Health Connect (Android, which most members in India use). One integration each covers many brands that sync to them. Add direct brand APIs (Fitbit, Garmin, Zepp/Amazfit) only where they're needed. Some need partner approval. Check which bands members actually wear and which of them sync to these platforms.
  - **Data out:** completed workouts and cardio minutes, so gym time counts in the member's other apps.
  - **Data in, kept modest:**
    - weight from smart scales could fill Log weight
    - heart rate during cardio could show on the summary
    - steps and sleep are context for the trainer and Jod.ai at the 4-week review, not daily auto-adjustment
    - no recovery scores: the PRD rules them out, and any rule needs the coach/physio review first
  - **Nutrition:** keep the one-tap diet preference. A nutrition app could share daily calories and protein as context for the trainer. No food logging inside Gym Jodi.
  - **Privacy:** health data is sensitive. Consent per source in Privacy & consent, read only what's needed, disconnect anytime, and decide who can see it (like scans: the member and their trainer).
- **Effect on the roadmap (decided 30 Nov):** the in-house nutrition tracker (#7, was P0), AI food photo logging (#13, was P1) and recipes (#18) stay on the roadmap at P2. If the integrations are built with nutrition apps, those three features are dropped. That's three features the team won't have to build and maintain, which is the point of staying focused.

### Still open
The full list is in `CLAUDE.md` → Open questions. The ones that shape the product story:
- **Members who leave the gym:** not designed yet.
- **Staff accounts:** how trainer and owner numbers get into the system, who removes them, and whether staff use the same app.
- **Plan changes between reviews:** can the plan change weights between the 4-week reviews?
- **Finish workout and the ••• menu:** the product designer wants to rethink both.
- **Next phase:** remove sets & reps tracking (the screens are already in the Feature Bank).
- **Before launch:** a certified coach or physio reviews every rule table.

---

## Before you publish

**Check what can be public.**
- **The PRD:** an internal document. Describe it in general terms, not by quoting it.
- **Names:** "Gym Jodi", "Jod.ai" and "Iron Temple" may be working names. Check with the team.
- **Client and pilot details:** don't publish them without approval.

**Gaps to fill.** These aren't in the repo and can't be inferred:
- **Research:** interviews, gym visits, observations. If there was any, add who, how many and what was learned. If not, say the work was based on the brief and domain review. New studies go through the `ux-research` skill into `research/` and the Research and evidence section above.
- **Testing:** usability sessions with beginners or trainers, and their results.
- **Pilot results:** the metrics above, once the pilot runs.
- **Team and credits:** names, roles and the length of the engagement.
- **Final brand assets:** the app logo is a placeholder (an accent tile with a dumbbell).

**Visuals to capture.** Open `App/Gym Jodi.html` in Chrome. Every frame is numbered, and the toggle at the top right switches dark and light.

| Story beat | Frames |
|---|---|
| Hero | 13 (Home), 22 (strength exercise), 44 (trainer reviews the plan) |
| AI builds, trainer approves | 11, 43, 46, 49, 13a |
| Help on the floor | 28, 29, 30, 50, 51, 54b |
| Pain handled calmly | 31, 32, 32a, 53 |
| Privacy | 07, 08, 41, 38c |
| Location instead of QR | 15, 16, 33a |
| Owner oversight | 62, 65, 67, 66b |
| Rigor: states and edge cases | 02a, 28a, 29b, 43a, 30c, 38b |
| Before and after the brief | Gym Companion frames next to the Gym Jodi equivalents (trainer sets weights vs approve; photos vs scans; QR vs location) |

---

## Suggested outlines

**Portfolio card (short):**
> A workout platform for independent gyms in India. An AI coach builds each beginner's plan from the gym's own machines, a trainer approves it in seconds, and help is one tap away on the floor. We turned a feature-heavy brief into a practical first version for members, trainers and owners: fewer steps, privacy by design, and calm, honest safety states.

**Case study (long):**
1. The problem and the people (members, trainers, owners), and the business: many gyms, zero setup for owners
2. The brief, and the three questions used to test it
3. Five decisions that shaped the product, told as thought process (question, options, choice, trade-off): the AI builds and the trainer approves; no logging for beginners; instant swaps; body scans instead of photos; location instead of QR
4. Designing for the floor: help, pain and honest status
5. Owners and staffing: oversight without approval
6. Rigor: 123 screens, every state, dark and light, a working prototype
7. What we cut, and why it's kept
8. What's next (occupancy, integrations instead of in-house features), and what the pilot will measure

**Report (internal):** At a glance → Problem → Business approach → Thought process behind the features → Feature inventory → States audit → What's next → Pilot metrics.
