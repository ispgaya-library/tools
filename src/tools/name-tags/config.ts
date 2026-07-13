export const nameTagConfig = {
  pdf: {
    pageWidthPt: 595,
    pageHeightPt: 842,
    tagWidthPt: 340,
    tagHeightPt: 425,
    halfWidthPt: 170,
    cardsPerPage: 1,
  },
  fonts: ['Open Sans', 'Georgia', 'Courier New'] as const,
  fontSizes: [18, 22, 24, 28, 32] as const,
  alignments: ['left', 'center', 'right'] as const,
  colors: {
    primaryText: '#111827',
    secondaryText: '#64748B',
    brandingOrange: '#D97706',
    cuttingGuide: '#CCCCCC',
  },
  defaults: {
    font: 'Open Sans' as const,
    fontSize: 24 as const,
    alignment: 'center' as const,
    organization: 'ISPGAYA',
  },
} as const

export type FontFamily = typeof nameTagConfig.fonts[number]
export type FontSize = typeof nameTagConfig.fontSizes[number]
export type Alignment = typeof nameTagConfig.alignments[number]
