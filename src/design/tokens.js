// Shared design tokens, importable by canvas renderers (which can't read Tailwind).
export const COLORS = {
  ink: '#0B0B0F',
  panel: '#101017',
  exl: '#F26722',
  exlBright: '#FF7E38',
  cyan: '#00D9E0',
  violet: '#7A63FF',
  mint: '#2BD98F',
  body: '#EDEDF2',
  mut: '#9C9CAF',
  dim: '#63637A',
}

// Node class semantics — mirrors the charter's Use Case Context Graph legend.
export const NODE_KIND = {
  hub: { color: COLORS.exl, label: 'Domain function' },
  info: { color: COLORS.cyan, label: 'Information' },
  decision: { color: COLORS.mint, label: 'Decision' },
  expertise: { color: COLORS.violet, label: 'Expertise' },
  outcome: { color: '#FF6B35', label: 'Outcome' }, // distinct coral-orange
}
