# Assigning members to trainers: how do gym and coaching platforms let an owner give members to a trainer, and move them in bulk?

- **Date:** 2026-11-30
- **Type:** Secondary (desk). No primary research yet.
- **Feeds:** the owner's trainer page in `App/Gym Jodi.html`: Add members (66d), next to Move members (66b, 66c) and Change trainer in the member record (68). `CLAUDE.md` → Owner & manager.
- **Who it's about:** owner or manager

## Headline
The common pattern starts from one member: open a client's row or profile, pick the new trainer, and save (TrueCoach, PushPress, Everfit). Bulk assignment exists in some products (Exercise.com, HubFit) as a checkbox selection on the client list, though we couldn't read those pages in full. None of the pages we read start from a trainer's page or show each member's current trainer in the selection list. So Gym Jodi's "Add members" from the trainer's page, with the list grouped by current trainer, is a less common pattern. It fits the owner's context (they're looking at a trainer), but it should be tested with owners before it's treated as settled.

## Findings

### 1. Most platforms assign one member at a time, starting from that member
- **Evidence:** three help centres we read in full each describe a single-client flow that starts from the client:
  - **TrueCoach:** client list → ⋯ next to the client → Transfer client → enter or pick the new coach → press and hold Transfer.
  - **PushPress:** member profile → Edit → "Assigned To" dropdown → Save. The page says "Where: Lead Detail page or Member Profile page."
  - **Everfit:** client profile → Transfer Client → pick a teammate → Update → confirm.

  None of the three mentions bulk.
  — [TrueCoach](https://help.truecoach.co/en/articles/2393611-transferring-client-accounts), [PushPress](https://help.pushpress.com/en/articles/508470-assigning-members-and-leads-to-staff), [Everfit](https://help.everfit.io/en/articles/3753878-transfer-a-client-within-a-workspace), all read 30 Nov 2026
- **Strength:** observed (three products, vendor documentation)
- **What it means for Gym Jodi:** keep **Change** in the member record (68) as the per-member path, because owners will expect it there. Add members and Move members are extra paths, not replacements.

### 2. Bulk assignment exists in some products, as a checkbox selection on the client list
- **Evidence:**
  - **Exercise.com's support page** (updated 28 May 2025) describes checking clients on the Clients tab, then "Bulk Manage", picking a sub-trainer and clicking Update. The page body didn't load when we fetched it, so this comes from the search engine's summary of the page.
  - **HubFit:** described in search results as having a bulk action to assign a coach. Not read in full.
  — [Exercise.com](https://www.exercise.com/support/assign-multiple-clients-to-staff-member-at-once), [HubFit](https://hubfit.com/help/academy/client-management/add-and-manage-clients), 30 Nov 2026
- **Strength:** claimed (vendor docs, seen only through search summaries)
- **What it means for Gym Jodi:** multi-select is an established idea, which supports both Move members (select, then pick a trainer) and Add members (select, into this trainer).

### 3. None of the pages read start from the trainer's page; the trainer side is usually a read-only roster
- **Evidence:** PushPress shows the people assigned to a coach under People → Staff → View Metrics ("Roster will have people assigned to coach listed"), but assignment happens on each member's record. None of TrueCoach, Everfit, PushPress or the Trainerize release note describe adding members from a trainer's page.
- **Strength:** inferred (an absence across the pages read; other products may do it)
- **What it means for Gym Jodi:** **adapt.** Starting from the destination ("give Sana members") is less common, but it matches what the owner is looking at, and it pairs with Move members (starting from the source) on the same page. **Test it** with owners (see the questions below).

### 4. No evidence either way on showing a member's current trainer in the selection list
- **Evidence:** none of the pages read describe a trainer column, a label, grouping or a filter by trainer in the client list. We couldn't verify how Exercise.com's list shows it.
- **Strength:** couldn't verify
- **What it means for Gym Jodi:** grouping by current trainer (with the member count in each header and Select all for each group) is our own design choice. Its reasoning:
  - the current trainer shows once per group, not on every row
  - the owner sees each trainer's load while rebalancing
  - "take 3 of Ravi's" is one group

  **Test it.**

### 5. Moving clients between trainers is a known pain point
- **Evidence:** an ABC Trainerize ideas-board request (16 May 2022, 2 votes, no status): "Easier way to swap clients with other trainers in my company… I need to ask the trainer to go and delete them from their trainerize first before I can add them." A 2014 Trainerize release note says clients can be "easily" reassigned between trainers. That's old, so current behaviour couldn't be verified.
  — [ABC Fitness ideas](https://ideas.abcfitness.com/forums/938694-staff-trainer-abc-ignite-engagement/suggestions/45180094-easier-way-to-swap-clients-between-trainers), [Trainerize blog](https://www.trainerize.com/blog/upgrade-to-streamline-experiences-for-multiple-trainer-businesses/), read 30 Nov 2026
- **Strength:** claimed (one request with 2 votes; weak on its own)
- **What it means for Gym Jodi:** owner-controlled moves that don't need the old trainer's action are worth having. Gym Jodi already works this way.

### 6. Confirmation styles vary; transfers can be one-way
- **Evidence:** TrueCoach confirms with a press-and-hold, says transfers out of an organisation "can't be undone", and fails a transfer if the new coach is at their client limit. Everfit confirms after Update. PushPress simply saves.
- **Strength:** observed (vendor docs)
- **What it means for Gym Jodi:** in Gym Jodi a move is reversible (move back) and stays inside one gym, so a light confirmation is enough. The Add bar names where members come from ("From Ravi 2 · Imran 1") instead of adding a dialog. Showing each trainer's member count while choosing (already in the move sheet) covers the load-limit concern without a hard limit.

### 7. When a trainer leaves
- **Evidence:** TrueCoach's team accounts move a departing coach's clients to the organisation owner automatically, and the owner then reassigns them. This comes from a search summary of the TrueCoach team-accounts article; the transfer page we read sends you to support when the old coach no longer uses TrueCoach.
- **Strength:** claimed
- **What it means for Gym Jodi:** this ties to the open question about removing a trainer account. A safe default when a trainer is removed: their members go to the owner's attention (or stay with no trainer) until moved, rather than disappearing. To decide.

## Feature matrix
| Product | Market | Start point | Bulk | Current trainer shown in list | Confirmation |
|---|---|---|---|---|---|
| TrueCoach | Global | Client row ⋯ | No (not mentioned) | Not mentioned | Press and hold |
| PushPress | Global | Member profile | No (not mentioned) | Not mentioned; roster on the staff page | Save |
| Everfit | Global | Client profile | No (not mentioned) | Not mentioned | Update, then confirm |
| Exercise.com | Global | Clients list, checkboxes | Yes (from search summary) | ? | Update |
| HubFit | Global | Client list bulk action | Yes (from search summary) | ? | ? |
| Indian gym software (MDM GymManager, others) | India | ? | ? | ? | ? |
| Gym Jodi | — | Member record (Change), trainer page (Add members, Move members) | Yes (Add and Move) | Grouped by current trainer, with counts (Add) | Bar names the sources (Add); trainer picker then confirm (Move) |

## Gaps and opportunities
- **Nobody documents starting from the trainer:** we found no product that adds members from a trainer's page. Gym Jodi offers all three entry points: member, source trainer and destination trainer.
- **Indian gym software is barely documented publicly:** MDM GymManager lists "assign personal trainers to members" as a feature (vendor claim) with no flow shown. How Indian owners reassign today is unknown. It may be a register or WhatsApp, which is a primary research question.

## Recommendations for the product designer
1. Keep the three paths: **Change** in the member record (finding 1), **Move members** on the source trainer's page, and **Add members** on the destination trainer's page (finding 3). Already built: 68, 66b–66c, 66d.
2. Keep Add members grouped by current trainer, with counts, search and Select all per group (finding 4), and test it with owners before calling it settled.
3. Keep the light confirmation, with the bar naming the sources (finding 6).
4. Decide what happens to a removed trainer's members (finding 7). **Decided 30 Nov (product designer):** no member is ever without a trainer. A trainer with members can't be removed until they're moved, and "Move members first" starts the same Move members flow (frames 66e–66g).

## Questions only the team can answer
- **How do owners at Indian gyms reassign members today,** and how often? This needs 3–5 owner and manager interviews at partner gyms.
- **Prototype tasks to run with owners:**
  - "Give Sana 3 of Ravi's members."
  - "Ravi is leaving: move his members."
  - "Change Arjun's trainer."

  Record which path each owner reaches for first, and whether grouping helps.
- **Can a member have more than one trainer?** For example a PT plus a floor trainer. One Trainerize request asks for this. Out of scope today.

## For the case study
- **Usable evidence (secondary):** "Across the help centres we read, assigning a member to a trainer starts from the member, one at a time. We added two paths owners need when they're managing trainers: moving members off a trainer, and adding members to one, with the list grouped by current trainer."
- **Visuals worth making:**
  - a three-path diagram (member → trainer; trainer → elsewhere; elsewhere → trainer)
  - the feature matrix above
  - before/after frames 66b–66d

## Limits
- **Coverage:** desk research only, mostly global (US/UK) products. Indian gym software barely documents these flows.
- **Unread pages:** two Exercise.com pages loaded without their article text, and My PT Hub's page refused automated access (403).
- **Old source:** the Trainerize release note is from 2014.
- **No primary evidence** from owners yet.

## Sources
1. TrueCoach, "Transferring Client Accounts". https://help.truecoach.co/en/articles/2393611-transferring-client-accounts (read 2026-11-30)
2. PushPress, "Core | Staff - Assigning Members and Leads". https://help.pushpress.com/en/articles/508470-assigning-members-and-leads-to-staff (read 2026-11-30)
3. Everfit, "Transfer a Client within a workspace". https://help.everfit.io/en/articles/3753878-transfer-a-client-within-a-workspace (read 2026-11-30)
4. Exercise.com, "How do I assign multiple clients to a Sub-Trainer at once?" https://www.exercise.com/support/assign-multiple-clients-to-staff-member-at-once (updated 2025-05-28; body not readable, search summary only, 2026-11-30)
5. Exercise.com, "How do I assign a client to a sub-trainer?" https://www.exercise.com/support/assign-a-client-to-a-staff-member (updated 2025-06-06; body not readable, 2026-11-30)
6. HubFit, "Add and manage clients". https://hubfit.com/help/academy/client-management/add-and-manage-clients (search summary only, 2026-11-30)
7. ABC Fitness ideas, "Easier way to swap clients between trainers". https://ideas.abcfitness.com/forums/938694-staff-trainer-abc-ignite-engagement/suggestions/45180094-easier-way-to-swap-clients-between-trainers (read 2026-11-30)
8. Trainerize blog, "Upgrade To Streamline Experiences For Multiple Trainers Businesses" (2014). https://www.trainerize.com/blog/upgrade-to-streamline-experiences-for-multiple-trainer-businesses/ (read 2026-11-30)
9. TrueCoach, "Team accounts". https://help.truecoach.co/articles/2403964-team-accounts (search summary only, 2026-11-30)
10. MDM Solutions, GymManager. https://mdmsolutions.biz/products/gymmanager (search summary only, 2026-11-30)
11. My PT Hub, "Reassign a client". https://support.mypthub.net/hc/en-us/articles/360026493574-Reassign-a-client (HTTP 403, not read)
