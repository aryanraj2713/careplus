# Careplus | Dependent care FSA paperwork

High-level design · Proposed US pilot · December 2026

**First release** — Help a parent check one daycare receipt, get missing details from the provider, and file through their existing benefits portal. Start with a guided checklist that runs entirely in the browser. Test it with parents before building document processing or integrations.

## Problem and product bet

A parent pays for daycare, receives a payment confirmation, and assumes it will support reimbursement. Weeks later the administrator asks for service dates. Now the parent must reconstruct the expense, contact daycare, and resubmit before the filing window closes. Unused funds can be forfeited.

Careplus can intervene while the parent has the receipt in hand. The first measure of value is whether parents resolve missing evidence before filing. The larger bet is that parents will pay to have someone manage this process repeatedly. Competition, rejection frequency, and willingness to pay remain open questions.

The [IRS's 2026 Form 2441 instructions](https://www.irs.gov/instructions/i2441) describe a federal dependent care assistance exclusion of up to $7,500, subject to filing circumstances and plan limits. This is neither a parent's available balance nor a reimbursement estimate. Careplus does no tax or balance calculation.

## Start with one case

Recruit parents from one employer plan using Optum. Confirm its current plan documents and portal instructions before onboarding. Support one child, one daycare center, one completed week of care and one provider-issued itemized receipt per check. Recurring daycare gives us a chance to observe repeat use with the same family.

For multiple weeks, mixed fees, third-party receipts, nannies, camps, or another plan, explain the scope limit and link to the relevant administrator guidance. An unsupported case says nothing about eligibility. Defer account connections, automatic filing, tax IDs, document storage and claims appeals.

### Example

A receipt reads “Maple Daycare · Sam Lee · Daycare tuition · Charged $320 · Paid November 6.” The parent selects **Payment date only**. Careplus flags the missing service dates, preserves the other answers in the open tab and offers a message to copy.

> Hi, could you send an updated itemized receipt for my child's daycare tuition showing the dates care was provided? The current receipt only shows the payment date. Thank you!

The parent sends it through their usual provider channel. When the corrected receipt arrives, they check it again and submit the provider's original corrected document. Careplus never adds dates to a receipt or creates evidence.

## Parent experience

1. **Confirm the plan.** Show employer, administrator, plan year, supported receipt type and source link. Ask the parent to confirm that these match their coverage. If unsure, show how to find the plan documents.
2. **Check the receipt.** Ask what the document actually shows. Offer “unsure” throughout. Names and dollar amounts stay on the receipt. Enter service dates locally to check timing.
3. **Resolve gaps.** List all issues together. Generate one editable request covering only missing provider details. For uncertain plan rules, direct the parent to benefits support. The parent controls every message.
4. **Prepare to file.** Show the checklist result, the filing cutoff and a link to the official portal. Remind the parent to attach the provider document and save the submission confirmation. Offer a generic calendar reminder for the verified deadline.
5. **Return after correction.** Recheck from scratch after closing the tab. During the pilot, ask parents separately whether the administrator requested more documentation.

### Decision rules

Use [Optum's documentation examples](https://www.optum.com/en/financial-services/learn/claims-resource-center/get-your-dcfsa-claim-approved.html) as the starting point. Verify any additional employer requirements before activating the checklist.

| Check | What the parent verifies | If it fails |
| --- | --- | --- |
| Provider | Daycare center is identified | Request provider name |
| Recipient | Child receiving care is named | Request child's name if only the payer appears |
| Service | Description identifies daycare | Request a description |
| Service dates | Actual care dates appear, in order | Request dates if missing. Ask the parent to recheck reversed dates |
| Charge | Care charge is itemized separately from payment or balance information | Request the charge for care |
| Timing | Care is complete and within the confirmed coverage window | Wait for care to finish or verify coverage with benefits support |
| Filing | Verified filing window remains open | If expired or unclear, contact the administrator about options |

Evaluate all checks on every change. Show **Check with administrator** for unsupported or uncertain plan cases, **Needs correction** for missing evidence, and **Wait for care to finish** for future service. Show **Checklist complete** only when every check passes. Always explain that the result depends on the parent's answers and the administrator decides the claim.

Keep the last eligible service day and last filing day separate. A grace period may extend eligible service dates. A run-out period allows filing for earlier care. For example, [San Luis Obispo County's 2026 materials](https://www.slocounty.ca.gov/departments/human-resources/forms-documents/benefits/open-enrollment/2026/2026-tax-savings-account-webinar#page=9) describe December 31 and March 15 respectively. Never use those dates as defaults for another plan.

## System design

~~~text
Reviewed plan configuration ──┐
                              ▼
Parent answers ──► Browser checklist ──► Local rule evaluation
                                               │
                        ┌──────────────────────┼───────────────────┐
                        ▼                      ▼                   ▼
                 Correction draft       Filing checklist     Calendar file
                        │                      │                   │
                 Parent sends it       Parent opens portal   Parent imports it
~~~

Deploy one static, mobile-friendly web app over HTTPS. The host serves application files and public plan rules. No claim API, database, login, OCR, AI service or background jobs are required.

| Component | Responsibility |
| --- | --- |
| Plan configuration | Store plan label, year, administrator, supported case, required fields, service window, filing cutoff and time zone, source links, portal URL, review date and version. Publish only verified public information. |
| Checklist | Keep field answers, service dates and coverage confirmation in memory. Clear on reset or reload. |
| Rule evaluator | Pure function of plan, answers and current time. Return issues, next actions and overall status. Use plan-local dates and respect the documented cutoff. |
| Output templates | Convert issue codes to plain language. Generate copyable text and an optional local calendar file with a generic title and no family details. |

**Operational safeguards.** Review plan rules before each plan year and whenever guidance changes. Disable completion and reminders for stale, conflicting or incomplete rules. Never infer a deadline from the calendar year. If a reminder date has passed, surface the deadline immediately. Explain that an imported calendar event cannot receive plan updates.

**Privacy.** Keep receipts on the parent's device outside the app. Avoid names, IDs, credentials and monetary inputs. Keep answers out of URLs, network requests, analytics and persistent browser storage. Use no third-party scripts or session replay. Verify in browser network and storage tools before the pilot.

## Pilot and release gates

**First experiment, before coding** — Walk five parents through a paper checklist using a synthetic receipt and then a receipt they keep private. Ask them to identify missing details and draft a request unaided first. Observe where the checklist changes their decision. If most already have usable receipts, investigate their actual filing bottleneck before expanding.

**First build** — Implement one reviewed plan configuration, the checklist, correction message and portal handoff. Add calendar export once the deadline is verified. Test with synthetic fixtures covering payer-only names, payment-only dates, paid-only amounts, multiple omissions, future care, out-of-window care, expired rules and a complete receipt. Test both sides of the filing cutoff and confirm a corrected answer removes its issue.

**Proposed pilot targets** — With ten parents, aim for eight to finish unaided within three minutes and zero false passes on incomplete test fixtures. Record anonymous counts of corrections requested, corrected receipts obtained, claims submitted, outcomes known and documentation requests among known outcomes. Report unknown outcomes separately. This small pilot tests usability and demand. It cannot establish a reduction in rejection rates.

**Expansion decision** — If reading receipts takes most of the effort, test on-device extraction with parent confirmation. If chasing providers dominates, pilot consent-based follow-up with a small group before automating it. If parents mainly miss deadlines, prioritize reminders. Require a separate privacy and access design before accepting documents or sending anything on a family's behalf.
