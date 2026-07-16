// ============================================================================
// Seeded response engine content. Each entry carries:
//  - match: keyword sets (any set fully matched → hit)
//  - answer: the grounded response (markdown-lite: **bold**, newlines)
//  - path: ordered node ids traversed in the live graph
//  - pathLabel: human-readable traversal shown under the answer
//  - sources: retrieved context for the right panel
// ============================================================================

export const STARTER_PROMPTS = [
  'Why was claim #4471 flagged?',
  'What is our subrogation approach for TX auto claims?',
  'Summarize open high-severity claims for underwriting review',
  'Who handles complex bodily-injury claims best, and why?',
]

export const RESPONSES = [
  {
    id: 'r-4471',
    match: [
      ['4471'],
      ['why', 'flag'],
      ['fraud', 'flag'],
    ],
    answer:
      'Claim **CLM-4471** (TX auto, bodily injury) was flagged by the fraud scoring model at **0.87 — high** on three converging signals.\n\n' +
      '**1. Loss pattern.** The FNOL places the loss at 2:40 AM on an unlit frontage road with no independent witnesses — police report PR-8841 notes both drivers gave near-identical scripted statements.\n' +
      '**2. Claims history.** ISO ClaimSearch returned two prior BI claims by the claimant in 26 months, both with the same chiropractic provider now attached to MR-2210.\n' +
      '**3. Treatment anomaly.** Medical report MR-2210 shows soft-tissue treatment beginning 11 days post-loss, exceeding the 0.92-percentile lag for comparable TX BI claims.\n\n' +
      'R. Patel’s SIU decision pattern routes this profile to **SIU referral before any reserve increase** — the recommended next step. Statutory clock: acknowledgment already satisfied under TX Ins. Code §542; the accept/reject window pauses upon SIU referral with written notice.',
    path: ['hub-claims', 'clm-4471', 'model-fraud', 'src-iso', 'doc-mr-2210', 'exp-rpatel', 'dec-fraudassess'],
    pathLabel: 'Claims Graph → CLM-4471 → Fraud Model → ISO ClaimSearch → MR-2210 → SIU Expertise → Fraud Assessment',
    sources: [
      { name: 'FNOL intake · CLM-4471', type: 'Claims Platform', rel: 98, snippet: 'Loss reported 02:40 CT, frontage rd near I-35 — no witnesses listed.' },
      { name: 'Police report PR-8841', type: 'Documents', rel: 94, snippet: 'Statements from both drivers materially similar in sequence and phrasing.' },
      { name: 'ISO ClaimSearch match', type: 'Fraud Management', rel: 91, snippet: '2 prior BI claims, 26 mo window, shared treating provider.' },
      { name: 'Fingerprint · R. Patel (SIU)', type: 'Expertise Graph', rel: 88, snippet: 'Escalation trigger: provider-overlap + treatment-lag ⇒ SIU before reserve action.' },
    ],
  },
  {
    id: 'r-subro-tx',
    match: [
      ['subrogation', 'tx'],
      ['subrogation', 'texas'],
      ['subro', 'auto'],
      ['subrogation', 'policy'],
      ['subrogation', 'approach'],
    ],
    answer:
      'For **Texas auto claims**, the subrogation posture is shaped by two controlling constraints and one house playbook.\n\n' +
      '**Made-whole first.** Texas applies the made-whole doctrine — recovery cannot be pursued against settlement proceeds until the insured is fully compensated, unless the policy contains express contrary language (POL-88291 does, via its subrogation-priority endorsement).\n' +
      '**Limitations clock.** Negligence actions carry a 2-year limitations period from date of loss. For CLM-5117 (DFW hail-lot collision), 14 months remain.\n' +
      '**Playbook v3.2.** D. Whitfield’s pattern: liability ≥ 70% adverse → demand package within 20 days of closing the property estimate; below that, arbitrate through AF absent a coverage dispute. Her lane runs a **31% higher net recovery yield** than the book average, driven by early demand timing.\n\n' +
      'Applied to the open TX book: 6 claims currently sit in the demand-ready state; 2 approach the arbitration filing threshold this quarter.',
    path: ['hub-subro', 'reg-tx-madewhole', 'doc-subro-play', 'clm-5117', 'exp-dwhit', 'out-recovery'],
    pathLabel: 'Subrogation Graph → TX Made-Whole Node → Playbook v3.2 → CLM-5117 → Subro Expertise → Recovery Achieved',
    sources: [
      { name: 'TX Made-Whole Doctrine', type: 'Regulatory Data', rel: 97, snippet: 'Insurer recovery subordinate to insured being made whole; policy override permitted.' },
      { name: 'Subrogation Playbook v3.2', type: 'Documents', rel: 95, snippet: '§4.1: adverse liability ≥70% → demand package ≤20 days post-estimate.' },
      { name: 'Fingerprint · D. Whitfield', type: 'Expertise Graph', rel: 90, snippet: 'Early-demand pattern correlates +31% net recovery vs. book average.' },
      { name: 'CLM-5117 liability file', type: 'Claims Platform', rel: 84, snippet: 'Adverse liability accepted 85% — demand-ready.' },
    ],
  },
  {
    id: 'r-highsev',
    match: [
      ['summarize', 'high'],
      ['open', 'high-severity'],
      ['high', 'severity', 'claims'],
      ['underwriting', 'review'],
    ],
    answer:
      'Three open high-severity claims meet the underwriting-review threshold (incurred ≥ $250K or systemic signal):\n\n' +
      '**CLM-4471 · TX auto BI** — incurred $310K, fraud score 0.87, SIU referral pending. Reserve held pending investigation; do not rate against this loss until SIU disposition.\n' +
      '**CLM-5203 · FL homeowner water** — incurred $284K, ongoing mitigation. FL §627.70131 prompt-pay clock at day 22 of 60. Roof age (19 yrs) at bind is the underwriting-relevant fact.\n' +
      '**CLM-4980 · CA workers’ comp** — incurred $402K, permanent-disability rating in dispute; QME scheduled. Long-tail development likely.\n\n' +
      '**Portfolio signal:** the DFW hail cluster has generated 212 PD claims in 30 days. The Enterprise Context Graph links 68% of them to two roofing-contractor networks — recommend a moratorium review for ZIPs 75220–75248 before renewal season.',
    path: ['hub-underwriting', 'clm-4471', 'clm-5203', 'clm-4980', 'sig-dfw-hail', 'dec-reserve', 'out-reserve'],
    pathLabel: 'Underwriting Graph → CLM-4471 / CLM-5203 / CLM-4980 → DFW Hail Signal → Reserve Determination → Optimal Reserve',
    sources: [
      { name: 'Severity watchlist (live)', type: 'Claims Platform', rel: 96, snippet: '3 claims ≥ $250K incurred; 1 flagged; 1 statutory clock running.' },
      { name: 'DFW hail cluster signal', type: 'Analytics & Reporting', rel: 92, snippet: '212 PD claims / 30 days; contractor-network concentration 68%.' },
      { name: 'FL §627.70131 tracker', type: 'Regulatory Data', rel: 87, snippet: 'CLM-5203 prompt-pay: day 22 of 60-day pay-or-deny window.' },
      { name: 'QME schedule · CLM-4980', type: 'Documents', rel: 81, snippet: 'Qualified medical evaluation set 08/03; PD rating disputed.' },
    ],
  },
  {
    id: 'r-adjusters',
    match: [
      ['who', 'bodily'],
      ['best', 'adjuster'],
      ['cycle', 'time'],
      ['complex', 'bi'],
      ['handles', 'complex'],
    ],
    answer:
      '**M. Chen** carries the strongest expertise fingerprint for complex bodily-injury claims.\n\n' +
      '**Decision patterns.** Reserves within 5% of ultimate on 83% of BI files (book: 61%). Escalates only on attorney representation plus specials > $75K — a tighter trigger than the book, which escalates on representation alone.\n' +
      '**Information sources.** Her traces consistently pull jurisdictional verdict ranges and treating-provider histories *before* first contact — the step most correlated with her outcomes.\n' +
      '**Outcomes impact.** Cycle time **12.4 days vs. 19.8** team average on complex BI; settlement-to-evaluation ratio 0.96.\n\n' +
      'The context layer has abstracted her sequence into a reusable trace: *verdict-range lookup → provider history → early contact with range anchor*. The Claims Triage Agent already routes TX/OK complex BI to this pattern; extending it to NM is the open recommendation.',
    path: ['hub-claims', 'exp-mchen', 'dec-liability', 'dec-reserve', 'out-settle'],
    pathLabel: 'Claims Graph → Expertise Fingerprint (M. Chen) → Liability Evaluation → Reserve Determination → Favorable Settlement',
    sources: [
      { name: 'Fingerprint · M. Chen', type: 'Expertise Graph', rel: 97, snippet: 'Reserve accuracy 83% within 5% of ultimate; cycle 12.4d vs 19.8d.' },
      { name: 'Abstracted trace T-118', type: 'Agent Traces', rel: 93, snippet: 'verdict-range → provider history → anchored first contact.' },
      { name: 'BI outcomes cohort Q2', type: 'Analytics & Reporting', rel: 85, snippet: 'Complex BI cohort n=142; Chen lane settlement/eval 0.96.' },
    ],
  },
  {
    id: 'r-reserve-4471',
    match: [
      ['reserve', '4471'],
      ['what', 'reserve'],
    ],
    answer:
      'Recommended posture for **CLM-4471**: hold the indemnity reserve at **$185K** and do not increase until SIU disposition.\n\n' +
      'The reserve model’s uninvestigated midpoint is $310K, but M. Chen’s reserve pattern and R. Patel’s SIU pattern both subordinate reserve action to the fraud assessment when the score exceeds 0.80 — historical files in this profile settle at a 42% discount to midpoint when SIU confirms staging indicators.\n\n' +
      'If SIU clears the file, the model re-anchors at $290–330K given MR-2210 specials and the 100/300 limits on POL-88291. Diary set for the §542 notice requirement either way.',
    path: ['clm-4471', 'dec-fraudassess', 'exp-rpatel', 'exp-mchen', 'dec-reserve', 'out-reserve'],
    pathLabel: 'CLM-4471 → Fraud Assessment → SIU + Claims Expertise → Reserve Determination → Optimal Reserve',
    sources: [
      { name: 'Reserve model output', type: 'Claims Platform', rel: 95, snippet: 'Uninvestigated midpoint $310K; staged-profile discount 42%.' },
      { name: 'POL-88291 declarations', type: 'Policy Platform', rel: 90, snippet: 'BI limits 100/300; subrogation-priority endorsement attached.' },
      { name: 'Fingerprint · M. Chen', type: 'Expertise Graph', rel: 86, snippet: 'Pattern: fraud score >0.80 ⇒ reserve freeze pending SIU.' },
    ],
  },
  {
    id: 'r-5203',
    match: [
      ['5203'],
      ['fl', 'water'],
      ['escalation', 'email'],
    ],
    answer:
      '**CLM-5203** (FL homeowner, water loss) — current state and the drafted escalation:\n\n' +
      'Mitigation invoices reached $284K incurred with the pack-out still open; FL §627.70131 requires pay-or-deny by **day 60** and we are at day 22. Coverage assessment confirms ensuing-loss language in POL-77413 responds; the roof-age exclusion does not apply to interior water damage from wind-created openings.\n\n' +
      '**Draft to field manager:** “CLM-5203 requires a coverage-position letter by Friday. Ensuing-loss analysis attached; mitigation spend is tracking 18% above regional benchmark — recommend an on-site audit of the mitigation vendor before the next draw. Statutory clock at day 22/60.”',
    path: ['clm-5203', 'pol-77413', 'reg-fl-627', 'dec-coverage', 'hub-compliance', 'out-settle'],
    pathLabel: 'CLM-5203 → POL-77413 → FL §627.70131 → Coverage Assessment → Compliance Graph → Favorable Settlement',
    sources: [
      { name: 'Mitigation ledger · CLM-5203', type: 'Claims Platform', rel: 96, snippet: '$284K incurred; vendor spend +18% vs regional benchmark.' },
      { name: 'POL-77413 · HO-3 form', type: 'Policy Platform', rel: 92, snippet: 'Ensuing-loss provision responds; roof-age exclusion inapplicable.' },
      { name: 'FL §627.70131', type: 'Regulatory Data', rel: 89, snippet: '60-day pay-or-deny; clock at day 22.' },
    ],
  },
]

// Topic fallbacks when nothing matches exactly — still grounded, still useful.
export const TOPIC_FALLBACKS = [
  {
    keywords: ['fraud', 'siu', 'staged', 'suspicious'],
    responseId: 'r-4471',
    preamble: 'Closest grounded context in the fraud domain — the active SIU-relevant file:\n\n',
  },
  {
    keywords: ['subro', 'subrogation', 'recovery', 'demand', 'arbitration'],
    responseId: 'r-subro-tx',
    preamble: 'Pulling the subrogation subgraph — here is the controlling context:\n\n',
  },
  {
    keywords: ['underwriting', 'portfolio', 'severity', 'exposure', 'renewal'],
    responseId: 'r-highsev',
    preamble: 'Reading the underwriting review lane — current high-severity picture:\n\n',
  },
  {
    keywords: ['reserve', 'reserving', 'indemnity'],
    responseId: 'r-reserve-4471',
    preamble: 'The most active reserve question on the book right now:\n\n',
  },
  {
    keywords: ['adjuster', 'expert', 'expertise', 'cycle', 'performance', 'who'],
    responseId: 'r-adjusters',
    preamble: 'Consulting the expertise fingerprints — strongest signal:\n\n',
  },
  {
    keywords: ['policy', 'coverage', 'endorsement', 'claim', 'email', 'escalat'],
    responseId: 'r-5203',
    preamble: 'Most relevant open file for that question:\n\n',
  },
]

export const UNKNOWN_RESPONSE = {
  id: 'r-unknown',
  answer:
    'I can ground answers in the current context graph across **claims, fraud, subrogation, underwriting, policy servicing, and compliance** — for this book that includes 4 active claim files, 2 policies, 3 expertise fingerprints, and the TX/FL regulatory nodes.\n\n' +
    'Try asking about a specific claim (e.g. CLM-4471), a jurisdiction posture (TX subrogation), or the portfolio (open high-severity claims).',
  path: ['hub-claims', 'hub-fraud', 'hub-subro', 'hub-underwriting', 'hub-policy', 'hub-compliance'],
  pathLabel: 'Unified Graph → domain hubs (no specific subgraph matched)',
  sources: [
    { name: 'Graph coverage map', type: 'Context Layer', rel: 70, snippet: '6 domains indexed; 48K entities; 37 expertise fingerprints.' },
  ],
}
