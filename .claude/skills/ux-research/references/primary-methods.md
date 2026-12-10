# Primary research: planning, materials and synthesis

## Contents
1. Choosing a method
2. Participants and screeners
3. Discussion guides (member, trainer, owner)
4. Gym-floor observation
5. Surveys
6. Usability tests on the prototype
7. Consent, privacy and incentives
8. Synthesis

---

## 1. Choosing a method

| Question type | Method | Typical size |
|---|---|---|
| Why do people do X; how do they decide | 1:1 interviews, 30–45 min | 5–8 per persona, until themes repeat |
| What actually happens on the floor | Observation at peak and off-peak hours, with permission | 2–3 sessions of 1–2 hours per gym |
| How many / how common | Survey | 100+ responses before quoting percentages; below that, report counts |
| Does this design work | Moderated usability test on `App/Gym Jody.html` | 5 per round, then fix and repeat |
| What happens over weeks | Diary study (WhatsApp check-ins work well in India) | 6–10 people, 1–2 weeks |

Ask about **past behaviour, not hypotheticals.** "Tell me about the last time you couldn't find a free machine" beats "Would you use a crowd meter?". People overpredict what they'll use, so never ask "would you use…".

## 2. Participants and screeners

Recruit through partner gyms; the owner's permission comes first. Mix:
- gyms (independent and small chains), neighbourhoods and timings (morning and evening crowds)
- genders, ages and languages

Don't let a gym owner pick only their happiest members.

**Screener questions** (keep each to a few, and screen out people who work in fitness tech):
- **Member, beginner:**
  - How long have you been going to this gym? (target: under 3 months, plus a few at 3–12 months for contrast)
  - How many days a week?
  - Do you follow a plan? From whom?
  - Phone (Android or iPhone)?
  - Language you're most comfortable in?
- **Trainer:**
  - Employed by the gym or freelance PT?
  - Members you look after?
  - Shift hours?
  - How do you give plans today (paper, WhatsApp, app)?
- **Owner or manager:**
  - Members?
  - Trainers?
  - Branches?
  - What software do you use today (if any)?
  - Who handles new member sign-up?

## 3. Discussion guides

**Structure:**
1. Warm-up
2. Their world today
3. The specific topic
4. Reactions to the prototype (if any), shown last so it doesn't steer earlier answers
5. Wrap-up

Rules for the session:
- Don't pitch the product.
- Use follow-ups: "Tell me more", "Why?", "What happened next?".
- Silence is fine.

**Member (beginner):**
- Walk me through your last visit, from deciding to go to leaving.
- How do you decide what to do once you're on the floor? What do you do when you're unsure?
- When did you last want help from a trainer? What happened?
- What's the most frustrating thing about the gym at the time you usually go?
- Have you ever had pain or felt unsafe on a machine? What did you do?
- What do you track today (steps, weight, food), and with what?

**Trainer:**
- Walk me through a busy evening shift.
- How do you write or update a member's plan today? How long does it take?
- How do members ask you for help? What happens when several ask at once?
- How do you handle a member who reports pain?
- If a tool wrote the plan and you approved it, what would make you reject one? (Ask about real past plans, not the idea.)

**Owner or manager:**
- How does a new member go from paying to their first workout here?
- How do you know whether members are being looked after?
- What makes members leave? How do you find out?
- How do you plan trainer shifts? When is the gym too crowded, and too empty?
- What software have you tried? What made you stop?

## 4. Gym-floor observation

**Before going:**
- get the owner's permission
- tell staff why you're there
- don't record members' faces

**Note at timed intervals:**
- **Crowding:** how many people are on the floor, and queues at machines.
- **Trainers:** where trainers are and what they're doing.
- **Members:** how they decide what to do next, with phone use and paper plans.
- **Help:** who asks trainers for help, and how long they wait.
- **Exits:** when people leave relative to arriving. This tests the occupancy rule of leaving 1–1.5 hours after starting.

Afterwards, write field notes the same day: what you saw, separate from what you think it means.

## 5. Surveys

- One idea per question.
- Neutral wording, and balanced scales.
- Always offer "Other" or "Not sure".
- Keep it under 5 minutes.
- Offer English and the main local language.
- Pilot it with 3 people first.
- Put demographics at the end.
- For percentages, report the base: "62% (n=140)".
- Don't use a survey to find out *why*; follow up with interviews.

## 6. Usability tests on the prototype

**Setup:**
- Run `App/Gym Jody.html` in Chrome, using the prototype phone and its Jump to panel.
- Give tasks as goals, not instructions. Ask participants to think aloud.
- Record whether each task succeeded, the time it took, where they hesitated, and what they said.

**Example tasks by persona:**
- **Member:**
  - Start today's workout at the gym.
  - Mark your sets on the leg press.
  - Your knee hurts on this exercise: get help.
  - Swap an exercise because the machine is taken.
  - Find what you did last Monday.
  - Log your weight.
- **Trainer:**
  - Review a new member's plan and ask for lighter leg press.
  - Approve the new version.
  - Accept and resolve a help request.
  - Add a new member who's at the desk.
- **Owner:**
  - Find out who trains Arjun and change it.
  - Move two of Sana's members to Imran.
  - See which trainer has the most plans waiting.

## 7. Consent, privacy and incentives

**Consent script** (in the participant's language), covering:
- who we are and why we're talking to them
- what we'll record (audio or notes; no video of faces)
- how long we keep it
- who sees it
- that they can skip any question or stop at any time

Get explicit consent before recording.

**Handle data in line with the DPDP Act:**
- collect the minimum
- store recordings securely
- anonymise in notes (M1, T1, O1)
- delete recordings after synthesis unless consent says otherwise

Health details (injuries, pain) are sensitive: note only what the research needs.

**Incentives:**
- agree them with the gym owner (a free PT session, gym merchandise, or a UPI payment)
- keep them the same for everyone
- never tie them to giving positive answers

## 8. Synthesis

1. Turn raw notes into one observation per line, tagged by participant (M3, T1…).
2. Group the lines into themes (affinity mapping), then count: "5 of 7 members…".
3. Write each theme as a finding:
   - what people do or need
   - evidence (the count and 1–2 verbatim quotes)
   - what it means for the product
4. Write the core needs as jobs to be done: "When I'm on the floor and unsure what's next, I want…, so I can…".
5. **Surface what doesn't fit:** contradictions, outliers, and things that disprove our assumptions. These are often the most valuable.
6. **State the limits:** sample size, which gyms, languages, and whether the gym owner recruited.

Never add imagined participants or paraphrase into quotes. If a quote is translated, mark it "(translated)".
