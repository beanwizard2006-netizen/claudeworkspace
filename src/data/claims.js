// 5 example claims for the Claims Explorer.
// Each claim carries three linked structures so the UI can *show its work*:
//   • keyEntities      — the parties/objects on the claim (each with a stable id)
//   • relationships    — edges between those entities, forming the claim's own
//                        dynamic graph (claim node id is always 'claim')
//   • scoreBreakdown   — the base rate + weighted factors that sum to fraudScore,
//                        each with the source it was drawn from, so the number is
//                        never a black box.

export const EXAMPLE_CLAIMS = [
  {
    id: 'CLM-9847',
    claimant: 'Sarah Chen',
    type: 'Auto Collision',
    filedDate: '2024-11-08',
    claimAmount: '$32,450',
    fraudScore: 0.78,
    fraudLevel: 'high-risk',
    status: 'SIU Referral Pending',
    summary:
      'Multi-vehicle accident on I-95. Claimant reports severe whiplash and ongoing PT. Loss pattern flags: similar claims filed 3mo prior, treatment from same provider network.',
    screeningResults: [
      { check: 'Duplicate Loss History', status: 'flagged', detail: '3 claims in 24mo from claimant' },
      { check: 'Treatment Provider Links', status: 'flagged', detail: 'Same network as prior fraud case' },
      { check: 'Injury Severity vs. Impact', status: 'alert', detail: 'Claimed injuries exceed typical impact velocity' },
      { check: 'Medical Records Timeline', status: 'clear', detail: 'Initial eval within expected window' },
    ],
    keyEntities: [
      { id: 'claimant', type: 'Claimant', value: 'Sarah Chen', risk: 'medium' },
      { id: 'provider', type: 'Provider', value: 'Advanced PT NYC', risk: 'high' },
      { id: 'location', type: 'Loss Location', value: 'I-95, Trenton NJ', risk: 'low' },
      { id: 'history', type: 'Claim History', value: '3 similar claims', risk: 'high' },
    ],
    relationships: [
      { from: 'claim', to: 'claimant', label: 'filed by' },
      { from: 'claim', to: 'location', label: 'occurred at' },
      { from: 'claimant', to: 'provider', label: 'treated by' },
      { from: 'claimant', to: 'history', label: 'matched to' },
      { from: 'provider', to: 'history', label: 'appears in' },
    ],
    scoreBreakdown: {
      base: 0.1,
      factors: [
        { label: 'Duplicate loss history', points: 0.26, source: 'ISO ClaimSearch · 3 matches / 24mo' },
        { label: 'Treatment-provider network flag', points: 0.22, source: 'SIU prior-case database' },
        { label: 'Injury vs. impact mismatch', points: 0.2, source: 'Biomechanical severity model' },
        { label: 'Medical timeline within window', points: 0.0, source: 'Claim intake records', note: 'no signal' },
      ],
    },
    nextSteps: 'SIU investigation initiated. Subrogation review in progress.',
  },
  {
    id: 'CLM-10234',
    claimant: 'Michael Rodriguez',
    type: 'Property Damage',
    filedDate: '2024-11-12',
    claimAmount: '$187,900',
    fraudScore: 0.45,
    fraudLevel: 'medium-risk',
    status: 'Coverage Review',
    summary:
      'Water damage claim from burst pipe in commercial warehouse. Claimant reports significant inventory loss. Adjuster notes: scope unclear, multiple contractors involved.',
    screeningResults: [
      { check: 'Claim Scope Alignment', status: 'alert', detail: 'Scope increased 40% from initial notice' },
      { check: 'Contractor Legitimacy', status: 'clear', detail: 'Contractors properly licensed' },
      { check: 'Inventory Documentation', status: 'flagged', detail: 'Limited pre-loss inventory records' },
      { check: 'Similar Property History', status: 'clear', detail: 'No prior water damage claims' },
    ],
    keyEntities: [
      { id: 'claimant', type: 'Claimant', value: 'M. Rodriguez', risk: 'low' },
      { id: 'property', type: 'Property', value: 'Warehouse, Jersey City', risk: 'medium' },
      { id: 'contractors', type: 'Contractors', value: '2 vendors', risk: 'low' },
      { id: 'inventory', type: 'Inventory', value: '$89K electronics', risk: 'medium' },
    ],
    relationships: [
      { from: 'claim', to: 'claimant', label: 'filed by' },
      { from: 'claim', to: 'property', label: 'covers' },
      { from: 'property', to: 'inventory', label: 'holds' },
      { from: 'property', to: 'contractors', label: 'repaired by' },
      { from: 'contractors', to: 'inventory', label: 'assessed' },
    ],
    scoreBreakdown: {
      base: 0.1,
      factors: [
        { label: 'Scope inflation (initial → current +40%)', points: 0.2, source: 'Adjuster scope tracking' },
        { label: 'Sparse pre-loss inventory records', points: 0.15, source: 'Documentation completeness check' },
        { label: 'Multiple contractors on single loss', points: 0.07, source: 'Vendor relationship graph' },
        { label: 'No prior water-damage history', points: -0.07, source: 'Property claim history' },
      ],
    },
    nextSteps: 'Specialist estimator visit scheduled. Coverage determination pending.',
  },
  {
    id: 'CLM-10445',
    claimant: 'Jennifer Walsh',
    type: 'Workers Compensation',
    filedDate: '2024-11-15',
    claimAmount: '$156,200',
    fraudScore: 0.92,
    fraudLevel: 'critical',
    status: 'Investigation + Legal Hold',
    summary:
      'Back injury claim from warehouse worker. Claimant filed 18mo after alleged incident with new employer. Treatment escalated to major surgery. Employer disputes injury mechanism.',
    screeningResults: [
      { check: 'Filing Timeline', status: 'critical', detail: '18mo post-injury; employer reports no incident' },
      { check: 'Treatment Severity', status: 'flagged', detail: 'Major surgery for minor reported injury' },
      { check: 'Medical Causation', status: 'critical', detail: 'No documented nexus to work' },
      { check: 'Claimant Employment History', status: 'flagged', detail: 'Multiple short-term WC claims' },
    ],
    keyEntities: [
      { id: 'claimant', type: 'Claimant', value: 'Jennifer Walsh', risk: 'critical' },
      { id: 'employer', type: 'Employer', value: 'WarehousePro LLC', risk: 'low' },
      { id: 'provider', type: 'Medical Provider', value: 'Ortho Specialty Grp', risk: 'medium' },
      { id: 'pattern', type: 'Claim Pattern', value: '5 WC / 4 years', risk: 'critical' },
    ],
    relationships: [
      { from: 'claim', to: 'claimant', label: 'filed by' },
      { from: 'claimant', to: 'employer', label: 'employed by' },
      { from: 'claimant', to: 'provider', label: 'treated by' },
      { from: 'claimant', to: 'pattern', label: 'matched to' },
      { from: 'provider', to: 'pattern', label: 'recurs in' },
    ],
    scoreBreakdown: {
      base: 0.1,
      factors: [
        { label: '18-month filing delay, incident disputed', points: 0.3, source: 'Incident timeline reconciliation' },
        { label: 'Surgery severity vs. reported injury', points: 0.22, source: 'Treatment-severity model' },
        { label: 'No documented medical causation to work', points: 0.22, source: 'Medical causation review' },
        { label: 'Repeat WC pattern (5 in 4 years)', points: 0.08, source: 'Cross-carrier claim index (ISO)' },
      ],
    },
    nextSteps: 'Investigator assigned. IME (Independent Medical Exam) scheduled. Litigation anticipated.',
  },
  {
    id: 'CLM-10112',
    claimant: 'Robert Patel',
    type: 'Home Insurance',
    filedDate: '2024-11-09',
    claimAmount: '$42,600',
    fraudScore: 0.22,
    fraudLevel: 'low-risk',
    status: 'Claims Processing',
    summary:
      'Roof damage from storm. Homeowner has 12yr policy history with carrier. Repair estimate provided by licensed roofer. No prior claims on this property.',
    screeningResults: [
      { check: 'Policy History', status: 'clear', detail: 'Long-standing customer, no red flags' },
      { check: 'Storm Verification', status: 'clear', detail: 'Event confirmed by weather service' },
      { check: 'Contractor Credentials', status: 'clear', detail: 'Licensed, insured, local' },
      { check: 'Scope Reasonableness', status: 'clear', detail: 'Damage consistent with storm impact' },
    ],
    keyEntities: [
      { id: 'claimant', type: 'Claimant', value: 'Robert Patel', risk: 'low' },
      { id: 'property', type: 'Property', value: 'SF home, PA', risk: 'low' },
      { id: 'event', type: 'Event', value: 'Hail storm 11/08', risk: 'low' },
      { id: 'contractor', type: 'Contractor', value: 'NE Roofing Co', risk: 'low' },
    ],
    relationships: [
      { from: 'claim', to: 'claimant', label: 'filed by' },
      { from: 'claim', to: 'property', label: 'covers' },
      { from: 'property', to: 'event', label: 'damaged by' },
      { from: 'property', to: 'contractor', label: 'repaired by' },
      { from: 'event', to: 'contractor', label: 'estimated by' },
    ],
    scoreBreakdown: {
      base: 0.1,
      factors: [
        { label: 'Storm-cluster seasonal claims', points: 0.1, source: 'Cat-event clustering' },
        { label: 'Standard peril, single-family dwelling', points: 0.06, source: 'Loss-type prior' },
        { label: '12-yr tenure, zero prior claims', points: -0.04, source: 'Policy history' },
      ],
    },
    nextSteps: 'Approval recommended. Payment processing initiated.',
  },
  {
    id: 'CLM-10556',
    claimant: 'David Thompson',
    type: 'Liability / Auto',
    filedDate: '2024-11-16',
    claimAmount: '$98,750',
    fraudScore: 0.68,
    fraudLevel: 'high-risk',
    status: 'Third-Party Negotiation',
    summary:
      'Bodily injury claim from auto accident. Third-party claimant represented by attorney. Claimant seeking excess of policy limits. Multiple prior claims by same attorney firm on our policies.',
    screeningResults: [
      { check: 'Attorney Claim Volume', status: 'flagged', detail: 'Same attorney filed 12 claims past year' },
      { check: 'Injury Valuation', status: 'alert', detail: 'Demand 2.8x typical for injury class' },
      { check: 'Medical Treatment Pattern', status: 'flagged', detail: 'Treatment stops coinciding with demand letter' },
      { check: 'Accident Report Verification', status: 'clear', detail: 'Police report on file' },
    ],
    keyEntities: [
      { id: 'claimant', type: 'Claimant', value: 'David Thompson', risk: 'high' },
      { id: 'attorney', type: 'Attorney', value: 'Thompson Legal', risk: 'high' },
      { id: 'insured', type: 'Insured', value: 'S. K. Martinez', risk: 'low' },
      { id: 'location', type: 'Loss Location', value: 'Route 1, DE', risk: 'medium' },
    ],
    relationships: [
      { from: 'claim', to: 'claimant', label: 'filed by' },
      { from: 'claim', to: 'insured', label: 'against' },
      { from: 'claimant', to: 'attorney', label: 'represented by' },
      { from: 'claim', to: 'location', label: 'occurred at' },
      { from: 'attorney', to: 'insured', label: 'demands from' },
    ],
    scoreBreakdown: {
      base: 0.08,
      factors: [
        { label: 'Attorney represented-claim volume (12/yr)', points: 0.24, source: 'Represented-claim volume index' },
        { label: 'Demand 2.8x injury-class median', points: 0.2, source: 'Injury valuation model' },
        { label: 'Treatment cessation at demand letter', points: 0.16, source: 'Treatment-timeline analysis' },
        { label: 'Accident independently verified', points: 0.0, source: 'Police report on file', note: 'no signal' },
      ],
    },
    nextSteps: 'Settlement offer $45K pending. Litigation defense standby.',
  },
]

export function getClaimById(id) {
  return EXAMPLE_CLAIMS.find((c) => c.id === id)
}
