// ============================================================================
// Expert Agent definitions + streaming trace scripts.
// 'loop' agents run continuously; 'trigger' agents wait for the user.
// Each script step: [text, ms until next step]
// ============================================================================

export const AGENTS = [
  {
    id: 'ag-triage',
    name: 'Claims Triage Agent',
    pattern: 'Trace T-118 · M. Chen',
    mode: 'loop',
    scripts: [
      [
        ['Polling FNOL queue — 3 new losses', 900],
        ['Fetched context · CLM-5241 (TX auto PD)', 1100],
        ['Coverage check · POL-90112 active, $500 comp ded.', 1200],
        ['Severity model: MODERATE (0.41)', 1000],
        ['Verdict-range lookup · Tarrant County', 1200],
        ['Routed to express lane → A. Torres', 1400],
      ],
      [
        ['Fetched context · CLM-5244 (OK auto BI)', 1000],
        ['Attorney letter detected in intake docs', 1200],
        ['Provider history pulled — no overlap flags', 1100],
        ['Complex-BI pattern applied (T-118)', 1000],
        ['Reserve anchor set · $92K (model ±5%)', 1300],
        ['Assigned senior lane → M. Chen', 1400],
      ],
      [
        ['Polling FNOL queue — 1 new loss', 900],
        ['Fetched context · CLM-5247 (TX hail PD)', 1000],
        ['DFW cluster signal matched — contractor net B', 1300],
        ['Photo-estimate variance +22% vs cluster median', 1200],
        ['Flagged for desk review before payment', 1300],
      ],
    ],
  },
  {
    id: 'ag-subro',
    name: 'Subrogation Recovery Agent',
    pattern: 'Playbook v3.2 · D. Whitfield',
    mode: 'loop',
    scripts: [
      [
        ['Scanning closed-estimate PD claims', 1000],
        ['CLM-5117 · adverse liability 85% confirmed', 1200],
        ['Made-whole check · endorsement present, clear', 1100],
        ['Demand package assembled — $41,300', 1300],
        ['Demand issued to adverse carrier (day 12/20)', 1500],
        ['Diary set · response due in 30 days', 1200],
      ],
      [
        ['Arbitration docket review — 2 candidates', 1100],
        ['CLM-5089 · liability disputed 60/40', 1200],
        ['Playbook §4.2 → file AF arbitration', 1200],
        ['Evidence bundle drafted · 14 exhibits', 1400],
        ['Filed · AF case 26-118834', 1300],
      ],
    ],
  },
  {
    id: 'ag-siu',
    name: 'SIU Referral Agent',
    pattern: 'Fingerprint · R. Patel',
    mode: 'trigger',
    description: 'Runs the SIU referral protocol on CLM-4471.',
    scripts: [
      [
        ['Fetched claim context · CLM-4471', 900],
        ['Fraud score 0.87 — threshold exceeded', 1000],
        ['Compiled indicators: loss pattern, ISO history, treatment lag', 1400],
        ['§542 notice drafted — clock pause on referral', 1200],
        ['Referral package → SIU queue (priority)', 1200],
        ['Reserve action locked pending disposition', 1100],
        ['Adjuster briefing email drafted for review', 1300],
      ],
    ],
  },
  {
    id: 'ag-uwreview',
    name: 'Underwriting Review Agent',
    pattern: 'Portfolio signal lane',
    mode: 'trigger',
    description: 'Reviews the DFW hail cluster exposure for renewal season.',
    scripts: [
      [
        ['Loading DFW hail cluster · 212 claims / 30d', 1000],
        ['Contractor-network concentration: 68%', 1200],
        ['Cross-referenced 1,840 in-force policies · ZIPs 75220–75248', 1400],
        ['Loss-ratio projection: 118% unmitigated', 1200],
        ['Drafted moratorium review memo', 1200],
        ['Routed to underwriting committee w/ evidence graph', 1400],
      ],
    ],
  },
]
