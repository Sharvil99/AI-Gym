---
name: ux-research
description: UX and market research for the Gym Jodi gym platform (member app, trainer app, owner view, admin) in India. Researches what features exist in the market and what evidence says works (competitor apps, app-store reviews, gym-industry sources), plans primary research (interview guides, screeners, surveys, gym-floor observation, usability tests on the prototype), synthesises notes the team brings back, and writes dated findings that feed feature decisions and CASE-STUDY.md. Use this whenever the user asks what competitors or other gyms/apps do, whether a feature idea is common or proven, how others solve something (crowd meters, wearables, trainer apps, onboarding, pricing pages), wants evidence before deciding a feature, wants to talk to members/trainers/owners, needs an interview guide, survey or test script, pastes interview or survey notes to make sense of, or wants research material for the case study — even if they never say the word "research".
compatibility: Market research needs web search (WebSearch) and page reading (WebFetch, or the web-fetch agent where there's no WebFetch tool).
---

# UX research for Gym Jodi

This skill turns questions about the market and about real people into evidence the team can act on. Each study:
- answers a question tied to a decision,
- shows where every claim came from,
- says what it means for the product,
- and leaves material the case study can use.

**Read first.** Before starting, read `CLAUDE.md` (decisions, open questions, and the rules for working with the product designer). Read the parts of `CASE-STUDY.md` and `ROADMAP.md` that touch the topic. A study that ignores what's already been decided wastes everyone's time, and the open questions are usually the best research questions.

## Two kinds of research, kept apart

- **Secondary (desk) research.** What already exists: competitor products, app-store listings and reviews, help centres, changelogs, published studies, industry articles. You can do this yourself with web search.
- **Primary research.** Evidence from real people: members, trainers, owners and managers at gyms. You can't do this yourself. You *can* plan it, write the materials, and synthesise what the team brings back.

Label every finding as secondary or primary. Desk research says what others built; only primary research says what *our* members, trainers and owners need. The case study will be judged on that distinction. If a study only has desk evidence, say so plainly rather than letting it read like user research.

## Ground rules

- **Never invent.** No made-up competitors, features, ratings, numbers, participants or quotes. If you couldn't verify something, say "couldn't verify". If a page wouldn't load, say that. An honest gap is useful; a plausible fabrication can sink a feature decision or a public case study.
- **Source everything.** Every claim gets a link and the date you read it. Products change, so dates matter.
- **Grade the evidence.** Not all evidence is equal. Use these levels, strongest first:
  1. **Measured:** published studies, or metrics a company has reported publicly
  2. **Observed:** a pattern across many user reviews or many primary sessions
  3. **Claimed:** vendor marketing, press releases, a single review
  4. **Inferred:** our reasoning from the above

  Say which level each finding rests on.
- **Count, don't vibe.** "Reviews complain about X" is weak. "14 of the 40 most recent 1–2 star Play Store reviews mention X (read 30 Nov)" is a finding.
- **Keep private things out of searches.** Search generic terms ("gym crowd meter app", "trainer app approve workout plan"). Never put the user's name, the company name, client names or internal product names into queries or URLs.
- **Research informs; the product designer decides.**
  - **Recommend, don't apply:** don't change product files, screens or decisions because of a finding. Write the implication and recommend it.
  - **On a yes:** record the decision in `CLAUDE.md`, and the evidence in `CASE-STUDY.md`.
  - **Removals need their own yes:** if a finding argues for removing an existing feature, ask that as its own plain question (CLAUDE.md, "No silent removals").
- **Think India first, then global.** The users are members, trainers and owners at independent gyms in India. Android is dominant, phone and OTP sign-in is normal, and people speak English, Hindi and regional languages (the sample gym is in Hyderabad: Telugu and Urdu too). Price sensitivity is high, and WhatsApp is everywhere. Global products are useful benchmarks, but say when a pattern may not transfer.

## Workflow

### 1. Frame the question
Turn the request into a research question tied to a decision. For example:
- "Should live occupancy show a count or a level?"
- "Which wearables do gym members in India actually use?"
- "Do trainers approve AI plans quickly, and what makes them reject one?"

Name:
- **who it's about:** member (beginner first), trainer, owner or manager, or Devpixel ops
- **what decision it feeds:** link the open question in `CLAUDE.md` if there is one
- **what would change our mind**

If the request is vague, propose a framing and go. Ask only when the decision itself is unclear.

### 2. Secondary research (desk)
Read `references/market-sources.md` for where to look and how to search well. In short:
1. **Build the set.**
   - **Direct competitors in India:** gym management software and gym member apps.
   - **Adjacent products:** workout and coaching apps, wearables, nutrition apps.
   - **Analogues:** products that solve the same problem in another domain, such as popular-times charts for occupancy.

   Find Indian products by searching, not from memory, and confirm each one exists and is current.
2. **For each product,** record what the feature is, how it works (flow, wording, defaults), who it's for, and the evidence that it works or doesn't.
3. **Mine reviews:**
   - read recent reviews on the Play Store first, then the App Store
   - count what comes up
   - quote short snippets with the store and date
4. **Note what nobody does.** The gaps are where Gym Jodi can stand out, for example plans built from the gym's own equipment with trainer approval.

Use WebSearch with `mode: "standard"` first. Switch to `"extended"` when results are thin or niche, or when the topic is recent or about prices. Read the pages that matter with WebFetch or the web-fetch agent; search snippets alone aren't evidence.

### 3. Primary research (with people)
Read `references/primary-methods.md`. Produce what the team needs to go and do it:
- the plan (question, method, participants, schedule)
- a screener
- the discussion guide or survey, or the usability test script for `App/Gym Jodi.html`
- a consent script
- the synthesis plan

Match the method to the question:
- **Interviews:** for why and how.
- **Gym-floor observation at peak hours:** for what people actually do. This is often the most revealing for this product.
- **Surveys:** for how many.
- **Prototype tests:** for whether a design works.

### 4. Synthesise what the team brings back
When the user pastes notes, transcripts or survey exports:
1. **Anonymise:** refer to participants as M1, T1, O1 (member, trainer, owner).
2. **Theme:** group what was said into themes, and count each one ("6 of 8 trainers").
3. **Quote:** keep quotes verbatim with the participant code. Translate when needed and say so.
4. **Don't smooth over disagreement:** surface contradictions and surprises.
5. **Separate:** keep what people said apart from what they did.

Never fill gaps with imagined participants. If the sample is small, say what it can and can't support.

### 5. Write the findings file
Save it to `research/<YYYY-MM-DD>-<short-topic>.md`, following `references/findings-template.md`. Then:
- add a one-line entry to `research/README.md` (the study log)
- tell the user, in a few lines, the headline findings, the recommended feature implications, and the questions only they can decide

### 6. Feed decisions and the case study
After the user responds:
- **Decisions they accept:** go into `CLAUDE.md` with the date and "(research: research/<file>)".
- **Evidence for the case study:** goes into `CASE-STUDY.md` → "Research and evidence". Use a short summary, the key numbers and quotes, and a link to the file. Always mark it secondary or primary.
- **Roadmap items the evidence moves:** get a dated note in `ROADMAP.md`.

## Output style

Findings files are read by designers, engineers and whoever writes the case study:
- **Plain language:** short sentences and plain facts.
- **Tables where they help:** for example a feature matrix, with products as rows. It stays readable at 4 or 40 products.
- **Relevance:** cut anything that doesn't change a decision or add to the case study.

## Reference files

- `references/market-sources.md`: where to look (competitor categories, review sources, industry sources), search tactics, and a checklist for each product. Read it for any secondary research.
- `references/primary-methods.md`: methods, screeners, discussion guides for members, trainers and owners, survey rules, prototype test tasks, consent and data handling, incentives and synthesis. Read it for any primary research plan or synthesis.
- `references/findings-template.md`: the structure of a findings file. Read it before writing one.
