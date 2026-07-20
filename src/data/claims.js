// 5 example claims for the Claims Explorer feature
// Each claim shows the dynamic graph creation, initial screening, fraud score, and key entities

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
      { type: 'Claimant', value: 'Sarah Chen', risk: 'medium' },
      { type: 'Provider', value: 'Advanced Physical Therapy NYC', risk: 'high' },
      { type: 'Accident Location', value: 'I-95, Trenton NJ', risk: 'low' },
      { type: 'Claim History', value: '3 similar claims', risk: 'high' },
    ],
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
      { type: 'Claimant', value: 'Michael Rodriguez', risk: 'low' },
      { type: 'Property', value: 'Warehouse, Jersey City', risk: 'medium' },
      { type: 'Contractors', value: '2 vendors', risk: 'low' },
      { type: 'Inventory', value: '$89K electronics', risk: 'medium' },
    ],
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
      { type: 'Claimant', value: 'Jennifer Walsh', risk: 'critical' },
      { type: 'Employer', value: 'WarehousePro LLC', risk: 'low' },
      { type: 'Medical Provider', value: 'Orthopedic Specialty Group', risk: 'medium' },
      { type: 'Claim Pattern', value: '5 WC claims in 4 years', risk: 'critical' },
    ],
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
      { type: 'Claimant', value: 'Robert Patel', risk: 'low' },
      { type: 'Property', value: 'Single-family home, PA', risk: 'low' },
      { type: 'Event', value: 'Hail storm 11/08/24', risk: 'low' },
      { type: 'Contractor', value: 'Northeast Roofing Co', risk: 'low' },
    ],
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
      { type: 'Claimant', value: 'David Thompson', risk: 'high' },
      { type: 'Attorney', value: 'Thompson Legal Associates', risk: 'high' },
      { type: 'Insured', value: 'Sarah K. Martinez', risk: 'low' },
      { type: 'Accident Location', value: 'Route 1, Delaware', risk: 'medium' },
    ],
    nextSteps: 'Settlement offer $45K pending. Litigation defense standby.',
  },
]

export function getClaimById(id) {
  return EXAMPLE_CLAIMS.find((c) => c.id === id)
}
