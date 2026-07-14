export const imageEditorConfig = {
  canvas: {
    outputWidth: 1020,
    outputHeight: 574,
    dpiScale: 1,
    previewMaxWidth: 1020,
    previewMaxHeight: 574,
  },
  overlay: {
    gradientHeightFraction: 0.28,
    gradientStartOpacity: 0,
    gradientEndOpacity: 0.92,
  },
  logo: {
    path: () => `${import.meta.env.BASE_URL}assets/ispgaya-logo.png`,
    rightMarginFraction: 0.025,
    bottomMarginFraction: 0.035,
    widthFraction: 0.12,
  },
  zoom: {
    min: 1,
    max: 4,
    step: 0.05,
    default: 1,
  },
} as const

