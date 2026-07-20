// ============================================================================
// EXLPraxis.ai — insurance knowledge seed
// Node ids are shared across the live graph, the chat engine's traversal
// paths, and the retrieved-context panel, so every answer can literally
// light up the subgraph it was grounded in.
// ============================================================================

// ---- core graph nodes -------------------------------------------------------
// kind: hub | info | decision | expertise | outcome
export const CORE_NODES = [
  // Domain function hubs — the Enterprise Context Graph's organizational knowledge
  { id: 'hub-claims', label: 'Claims Management', kind: 'hub', size: 3 },
  { id: 'hub-underwriting', label: 'Underwriting Support', kind: 'hub', size: 3 },
  { id: 'hub-fraud', label: 'Fraud Management', kind: 'hub', size: 3 },
  { id: 'hub-subro', label: 'Subrogation & Recovery', kind: 'hub', size: 3 },
  { id: 'hub-policy', label: 'Policy Servicing', kind: 'hub', size: 3 },
  { id: 'hub-compliance', label: 'Compliance & Regulatory', kind: 'hub', size: 3 },

  // Information nodes — claims, policies, documents, regulations
  { id: 'clm-4471', label: 'CLM-4471 · TX Auto BI', kind: 'info', size: 2 },
  { id: 'clm-5203', label: 'CLM-5203 · FL Water Loss', kind: 'info', size: 2 },
  { id: 'clm-5117', label: 'CLM-5117 · TX Hail PD', kind: 'info', size: 2 },
  { id: 'clm-4980', label: 'CLM-4980 · CA WC Injury', kind: 'info', size: 2 },
  { id: 'pol-88291', label: 'POL-88291 · TX PA 100/300', kind: 'info', size: 1 },
  { id: 'pol-77413', label: 'POL-77413 · FL HO-3', kind: 'info', size: 1 },
  { id: 'reg-tx-542', label: 'TX Ins. Code §542', kind: 'info', size: 2 },
  { id: 'reg-tx-madewhole', label: 'TX Made-Whole Doctrine', kind: 'info', size: 1 },
  { id: 'reg-fl-627', label: 'FL Stat. §627.70131', kind: 'info', size: 1 },
  { id: 'doc-mr-2210', label: 'Medical Report MR-2210', kind: 'info', size: 1 },
  { id: 'doc-pr-8841', label: 'Police Report PR-8841', kind: 'info', size: 1 },
  { id: 'src-iso', label: 'ISO ClaimSearch', kind: 'info', size: 1 },
  { id: 'model-fraud', label: 'Fraud Scoring Model', kind: 'info', size: 2 },
  { id: 'sig-dfw-hail', label: 'DFW Hail Cluster Signal', kind: 'info', size: 1 },
  { id: 'doc-subro-play', label: 'Subrogation Playbook v3.2', kind: 'info', size: 1 },

  // Decision nodes — the assessments the Use Case Context Graph connects
  { id: 'dec-coverage', label: 'Coverage Assessment', kind: 'decision', size: 2 },
  { id: 'dec-liability', label: 'Liability Evaluation', kind: 'decision', size: 2 },
  { id: 'dec-fraudassess', label: 'Fraud Assessment', kind: 'decision', size: 2 },
  { id: 'dec-reserve', label: 'Reserve Determination', kind: 'decision', size: 2 },

  // Expertise fingerprints
  { id: 'exp-mchen', label: 'M. Chen · Claims Expertise', kind: 'expertise', size: 2 },
  { id: 'exp-rpatel', label: 'R. Patel · SIU Expertise', kind: 'expertise', size: 2 },
  { id: 'exp-dwhit', label: 'D. Whitfield · Subro Expertise', kind: 'expertise', size: 2 },

  // Outcomes
  { id: 'out-reserve', label: 'Optimal Reserve', kind: 'outcome', size: 2 },
  { id: 'out-settle', label: 'Favorable Settlement', kind: 'outcome', size: 2 },
  { id: 'out-recovery', label: 'Recovery Achieved', kind: 'outcome', size: 2 },
]

export const CORE_LINKS = [
  // hub mesh (organizational knowledge is interconnected)
  ['hub-claims', 'hub-fraud'],
  ['hub-claims', 'hub-subro'],
  ['hub-claims', 'hub-underwriting'],
  ['hub-claims', 'hub-policy'],
  ['hub-underwriting', 'hub-compliance'],
  ['hub-fraud', 'hub-compliance'],
  ['hub-subro', 'hub-compliance'],
  ['hub-policy', 'hub-underwriting'],

  // claims into hubs + related entities
  ['clm-4471', 'hub-claims'],
  ['clm-4471', 'model-fraud'],
  ['clm-4471', 'src-iso'],
  ['clm-4471', 'doc-pr-8841'],
  ['clm-4471', 'doc-mr-2210'],
  ['clm-4471', 'pol-88291'],
  ['clm-4471', 'dec-fraudassess'],
  ['clm-5203', 'hub-claims'],
  ['clm-5203', 'pol-77413'],
  ['clm-5203', 'reg-fl-627'],
  ['clm-5203', 'dec-coverage'],
  ['clm-5117', 'hub-subro'],
  ['clm-5117', 'sig-dfw-hail'],
  ['clm-5117', 'dec-liability'],
  ['clm-4980', 'hub-claims'],
  ['clm-4980', 'dec-reserve'],

  // policies & regs
  ['pol-88291', 'hub-policy'],
  ['pol-77413', 'hub-policy'],
  ['reg-tx-542', 'hub-compliance'],
  ['reg-tx-542', 'hub-claims'],
  ['reg-tx-madewhole', 'hub-subro'],
  ['reg-tx-madewhole', 'hub-compliance'],
  ['reg-fl-627', 'hub-compliance'],
  ['doc-subro-play', 'hub-subro'],
  ['model-fraud', 'hub-fraud'],
  ['src-iso', 'hub-fraud'],
  ['sig-dfw-hail', 'hub-underwriting'],

  // decisions to expertise
  ['dec-coverage', 'exp-mchen'],
  ['dec-liability', 'exp-mchen'],
  ['dec-fraudassess', 'exp-rpatel'],
  ['dec-reserve', 'exp-mchen'],
  ['dec-liability', 'exp-dwhit'],
  ['doc-subro-play', 'exp-dwhit'],
  ['model-fraud', 'dec-fraudassess'],

  // expertise to outcomes
  ['exp-mchen', 'out-reserve'],
  ['exp-mchen', 'out-settle'],
  ['exp-rpatel', 'out-settle'],
  ['exp-dwhit', 'out-recovery'],
  ['dec-reserve', 'out-reserve'],
  ['dec-liability', 'out-recovery'],
]

// ---- connectors (left rail + ingestion sources) -----------------------------
export const CONNECTORS = [
  {
    id: 'con-claims',
    name: 'Claims Platform',
    system: 'Guidewire ClaimCenter',
    kind: 'info',
    feeds: ['hub-claims', 'dec-reserve'],
    spawnLabels: ['FNOL #5', 'Adjuster note', 'Reserve change', 'ISO match', 'Loss photo set', 'Demand letter'],
  },
  {
    id: 'con-policy',
    name: 'Policy Platform',
    system: 'Duck Creek Policy',
    kind: 'info',
    feeds: ['hub-policy', 'dec-coverage'],
    spawnLabels: ['Endorsement', 'Renewal quote', 'Coverage change', 'New bind', 'Cancellation'],
  },
  {
    id: 'con-crm',
    name: 'CRM',
    system: 'Salesforce FSC',
    kind: 'info',
    feeds: ['hub-policy', 'hub-claims'],
    spawnLabels: ['Call summary', 'Complaint log', 'Agent touchpoint', 'NPS response'],
  },
  {
    id: 'con-email',
    name: 'Email',
    system: 'Exchange · adjuster inboxes',
    kind: 'info',
    feeds: ['hub-claims', 'hub-subro'],
    spawnLabels: ['Attorney letter', 'Carrier demand', 'Appraisal thread', 'Settlement offer'],
  },
  {
    id: 'con-docs',
    name: 'Documents',
    system: 'OnBase repository',
    kind: 'info',
    feeds: ['dec-coverage', 'dec-liability'],
    spawnLabels: ['Medical record', 'Police report', 'Repair estimate', 'Policy form ed. 06/24'],
  },
  {
    id: 'con-reg',
    name: 'Regulatory Data',
    system: 'NAIC · state DOI feeds',
    kind: 'info',
    feeds: ['hub-compliance'],
    spawnLabels: ['TX DOI bulletin', 'FL rule change', 'NAIC model update', 'Rate filing'],
  },
  {
    id: 'con-ml',
    name: 'ML Models',
    system: 'Model serving · in-house',
    kind: 'info',
    feeds: ['hub-fraud', 'dec-fraudassess'],
    spawnLabels: ['Fraud score', 'Anomaly detection', 'Pattern match', 'Prediction', 'Confidence interval'],
  },
  {
    id: 'con-api',
    name: 'Third-party APIs',
    system: 'ISO · LEXIS · VIN decode',
    kind: 'info',
    feeds: ['hub-claims', 'hub-underwriting'],
    spawnLabels: ['Theft history', 'VIN data', 'Weather history', 'MLS record', 'Bankruptcy check'],
  },
  {
    id: 'con-analytics',
    name: 'Analytics Platform',
    system: 'Snowflake · dbt',
    kind: 'info',
    feeds: ['hub-claims', 'hub-fraud', 'hub-subro'],
    spawnLabels: ['Cohort analysis', 'Settlement trend', 'Recovery rate', 'Loss ratio', 'Time-to-close'],
  },
  {
    id: 'con-unstructured',
    name: 'Unstructured Data',
    system: 'OCR · speech-to-text',
    kind: 'info',
    feeds: ['hub-claims', 'dec-liability'],
    spawnLabels: ['Claim photo analysis', 'Audio interview transcript', 'Handwritten note OCR', 'Video frame extraction'],
  },
]

// ---- retrieved-context sources shown in the right panel ---------------------
export const DEFAULT_PANEL = {
  title: 'Context layer status',
  subtitle: 'The unified graph, before any question is asked.',
  stats: [
    { label: 'Entities resolved', value: '48,211' },
    { label: 'Relationships', value: '312,940' },
    { label: 'Expertise fingerprints', value: '37' },
    { label: 'Taxonomy coverage', value: '94%' },
  ],
}
