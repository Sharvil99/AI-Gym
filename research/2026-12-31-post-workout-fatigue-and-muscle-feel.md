# Post-workout inputs: what to ask a beginner about tiredness and how their muscles feel, so Jod.ai can adjust the plan

- **Date:** 2026-12-31
- **Type:** Secondary (desk). No members were asked.
- **Feeds:** the user's 31 Dec ask ("add more optional inputs to understand how tired they are and how they are feeling muscle wise … do research and let me know"); CLAUDE.md §3 "After the workout" and the Open question "After the workout (30 Dec)"; the soreness part of "3D figure and soreness (30 Dec)".
- **Who it's about:** member (beginner)

## Headline

- **The score we have is the right core.** The one score (Too easy / Just right / Hard) is already a session-effort rating, and session-effort ratings are the best-supported single question after a workout. It shouldn't become a 0–10 number for beginners, who misjudge effort by several reps.
- **Soreness belongs before the next workout.** Soreness shows up a day or two later, so asking about it right after a workout measures the wrong thing. The Before you start Soreness bar is the right place to ask, with an optional "Where?" when it's low.
- **What to add after the score:**
  1. One optional "How tired are you?" bar.
  2. One optional "Where did you feel it?" tap on today's muscles.
  3. One optional "Any exercise too much?" pick. Apps that rate only the whole workout get complaints about this.

## Findings

### 1. A whole-session effort rating is the best-supported single question
- **Evidence:**
  - Foster's session RPE (one CR-10 rating of the whole session) is validated in 36 studies, mainly in sport [2].
  - A 2022 meta-analysis found RPE a valid measure of effort in resistance exercise [3].
  - Evidence for session RPE in resistance training specifically is thinner, from small studies (for example 17 people) [1].
- **Strength:** measured
- **What it means for GymJody:** adopt as we have it. How was your workout? already asks this, in three words instead of a number.

### 2. Beginners misjudge how hard a set was
- **Evidence:**
  - Less experienced lifters under-predict the reps they had left by about 4–5 reps; experienced lifters by about 1–2 (Steele et al. 2017, as summarised in [5]).
  - The original paper says accuracy "improves with resistance training experience" [4].
  - One source says training status doesn't affect accuracy [6], so the evidence is mixed.
- **Strength:** measured (mixed)
- **What it means for GymJody:** avoid per-set RPE and reps-in-reserve for beginners. Hevy offers per-set RPE (6–10) as a setting that's off by default [7], which fits experienced lifters, not ours. Keep words for effort, not numbers.

### 3. Soreness doesn't track muscle damage or growth, and it peaks a day or two later
- **Evidence:**
  - Soreness "correlated poorly" with markers of muscle damage [8].
  - Training that causes little damage still produced similar growth and strength gains [9].
- **Strength:** measured
- **What it means for GymJody:**
  - Don't ask "how sore are you?" right after a workout.
  - Don't reward soreness, and don't treat it as progress.
  - Ask about soreness before the next workout (the Soreness bar), and use it to make that workout lighter, as `rdyOut` already does.

### 4. Wellness questionnaires ask about sleep, stress, fatigue and soreness, and Before you start already covers all four
- **Evidence:**
  - The Hooper index is four 7-point items: sleep, stress, fatigue and muscle soreness [10].
  - In pro soccer, all four rose and fell with training load [10]; in basketball, soreness and fatigue tracked it more than sleep and stress did [10].
  - Its own reliability isn't well established: no psychometric study was found.
- **Strength:** measured (correlational)
- **What it means for GymJody:**
  - Our five bars (Feeling, Sleep, Energy, Soreness, Stress) are a Hooper-style check, which is a good thing to say in the case study.
  - Don't repeat them after the workout.

### 5. Perceived recovery is a valid one-question check, and it suits the start of the next session
- **Evidence:** the Perceived Recovery Status scale (one 0–10 rating) tracked performance the day after a hard squat session (r about .8) [11, 12]. Even so, the same score in two people doesn't mean they're equally recovered [12].
- **Strength:** measured (small studies)
- **What it means for GymJody:** adapt. Energy and Soreness on Before you start already do this job. Compare a member with their own history, never with other members.

### 6. Apps that rate only the whole workout get complaints that one hard exercise can't be flagged
- **Evidence:**
  - Freeletics asks a five-step Too easy → Too hard rating and a technique slider after each workout or exercise [13].
  - On its forum, users wrote that they "have to mark the entire workout" to flag one exercise.
  - Other users there said the coach overcorrected, or that their feedback changed nothing [14].
- **Strength:** observed (a few forum threads, not counted systematically)
- **What it means for GymJody:** adopt an optional "Any exercise too much?" pick from today's list. Exercise ratings exist today only on View summary, and the 30 Dec score removed the after-each-exercise question.

### 7. Other apps mostly work fatigue out from logged sets, not from questions
- **Evidence:**
  - Fitbod estimates recovery per muscle (0–100%) from sets, reps and load; its only feedback is per exercise (more, less, never) [15].
  - WHOOP estimates muscular load from its sensors and says perceived exertion was less repeatable (85%) than its measure (97%). That's a vendor claim [16].
  - Future's human coaches ask after workouts how it felt and whether to make the next one harder or easier [17].
  - Body-map soreness logging exists only in small recovery apps (Recover Athletics, MuChills) [18].
- **Strength:** claimed (vendor pages and reviews)
- **What it means for GymJody:** our sets are logged (and recorded), so Jod.ai can estimate load without asking. Questions should fill what logs can't see: how tired the member feels, where they felt it, and what was too much.

## Feature matrix

| Product | Market | Whole-workout effort | Per-exercise feedback | Fatigue question | Soreness or where | Notes |
|---|---|---|---|---|---|---|
| Freeletics | global | Yes, 5 steps | Yes, plus a technique slider | No | No | Users say it's all-or-nothing [13, 14] |
| Fitbod | global | No | More / less / never | No | Estimated per muscle, not asked | [15] |
| Hevy | global | No | Per-set RPE 6–10, off by default | No | No | [7] |
| WHOOP | global | Estimated by sensor | Logged sets | Recovery from the band | No | [16] |
| Future | global (US) | Asked by a human coach | ? | ? | ? | Reviews only [17] |
| JEFIT, Strong, cult.fit | global / India | couldn't verify | couldn't verify | couldn't verify | couldn't verify | Pages didn't describe it |
| Recover Athletics | global | No | No | No | Body map | A recovery app [18] |
| **GymJody** | India | Yes, 3 faces (30 Dec) | View summary only | Before you start: Energy | Before you start: Soreness bar | Proposed below |

## Gaps and opportunities

- No gym app found asks "where did you feel it?". It suits beginners, who often can't tell whether an exercise worked the right muscle, and our 3D body can show the answer.
- No app found links soreness to the next workout in one place. GymJody can, through Before you start.

## Recommendations for the product designer

1. **Keep the three faces as the only required tap** (findings 1 and 2). No 0–10 scale.
2. **Under the faces, add an optional "Tell Jod.ai more" area**, closed by default, with at most three questions (finding 7). Skip and Save behave as they do now.
   - **a. How tired are you now?** One bar in the Before you start style: Fresh … Wiped out (findings 4 and 5). Feeds Jod.ai's load.
   - **b. Where did you feel it?** Today's muscles as tiles, or a tap on the body, multi-pick (gap 1). Jod.ai compares it with the muscles each exercise targets. A main muscle that's never felt suggests checking form or swapping the exercise.
   - **c. Any exercise too much?** Today's exercises as tiles, multi-pick (finding 6). Jod.ai lightens or swaps only those, at the next 4-week rebuild or with the trainer's approval.
   - **Pain stays separate** (red is for pain only): Joint pain is already on View summary and Report pain. If the member picks it here, route it to the pain flow.
3. **Ask soreness the next time, not now** (finding 3). On Before you start, when Soreness is at Sore or worse, show "Where?" with the muscle groups, like Injured's "Where?". Jod.ai lightens exercises that use those muscles today.
4. **Don't show soreness as progress or as a goal** (finding 3). This fits "Muscles worked" over "Soreness" on Home (CLAUDE.md open question).

## Questions only the team can answer

- Should the three extra questions be open, or closed under "Tell Jod.ai more"? Open gets more answers but adds scrolling.
- Should a trainer see "too much" picks between rebuilds? Does Jod.ai change anything before the 4-week rebuild (the existing open question on mid-cycle changes)?
- **Primary research to run:** a prototype test with 5–6 beginners at Iron Temple, timing the end-of-workout flow and counting skips. Then, after two weeks of use, check how often the optional questions are answered.

## For the case study

- **Usable evidence (secondary):**
  - Our pre-workout check matches a published wellness questionnaire (Hooper's four items).
  - Beginners misjudge effort by about 4–5 reps, which is why GymJody asks in words, not numbers.
  - Soreness isn't progress, which is why soreness is asked the next day.
- **Visuals worth making:** the feature matrix; a timeline showing what's asked before the workout, after it, and the next day.

## Limits

- Desk research only: nothing here is from our members.
- Competitor details come from vendor pages and forums, and some (JEFIT, Strong, cult.fit) couldn't be verified.
- Most validation studies are in athletes, not beginners at Indian gyms.
- The forum complaints weren't counted systematically.

## Sources

1. Egan, session RPE in resistance training, UW–La Crosse JUR: https://www.uwlax.edu/globalassets/offices-services/urc/jur-online/pdf/2003/egan.pdf (read 2026-12-31)
2. Haddad et al., session-RPE review, Frontiers in Neuroscience 2017: https://www.frontiersin.org/articles/10.3389/fnins.2017.00612/pdf (read 2026-12-31)
3. RPE in resistance exercise meta-analysis, Sports Medicine Open 2022: https://link.springer.com/10.1186/s40798-021-00386-8 (read 2026-12-31)
4. Steele et al. 2017, predicting repetitions to failure, PeerJ: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5712461/ (read 2026-12-31)
5. Weight-dependent 1RM prediction (summarises Steele 2017), arXiv: https://arxiv.org/pdf/2603.17495 (read 2026-12-31)
6. Stronger by Science, reps in reserve: https://www.strongerbyscience.com/reps-in-reserve (read 2026-12-31)
7. Hevy help, what is RPE: https://help.hevyapp.com/hc/en-us/articles/34490600233111 (read 2026-12-31)
8. 2002 study, DOMS does not reflect muscle damage: https://pubmed.ncbi.nlm.nih.gov/12453160/ (read 2026-12-31)
9. 2017 review, European Journal of Applied Physiology: https://dx.doi.org/10.1007/s00421-017-3792-9 (read 2026-12-31)
10. Hooper index studies (soccer, basketball): https://pmc.ncbi.nlm.nih.gov/articles/PMC8919895 and https://informahealthcare.com/doi/full/10.1080/15438627.2016.1239579 (read 2026-12-31)
11. Laurent et al. 2011, perceived recovery status scale: https://pubmed.ncbi.nlm.nih.gov/20581704/ (read 2026-12-31)
12. Perceived recovery status after a back-squat protocol: https://ouci.dntb.gov.ua/works/4O1RMzz9 (read 2026-12-31)
13. Freeletics, "Mastering RPE: why workout feedback matters": https://www.freeletics.com/en/blog/posts/what-is-the-purpose-of-the-feedback-i-am-asked-to-give-after-each-workout/ (read 2026-12-31)
14. Freeletics forum, workouts not adapting to feedback: https://forum.freeletics.com/t/workouts-not-adapting-based-on-my-feedback/3027 and https://forum.freeletics.com/t/coach-keeps-suggesting-too-much-too-hard-beat-your-pbs/10635 (read 2026-12-31)
15. Fitbod help, muscle recovery: https://help.fitbod.me/hc/en-us/articles/360006269014-Muscle-Recovery (read 2026-12-31)
16. WHOOP, how WHOOP measures muscular load: https://www.whoop.com/ca/en/thelocker/how-whoop-measures-muscular-load/ (read 2026-12-31)
17. Healthline, Future review: https://www.healthline.com/nutrition/future-fitness-review (read 2026-12-31)
18. Recover Athletics, App Store: https://apps.apple.com/app/1488347465 (read 2026-12-31)
