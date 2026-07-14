export const instaEditorConfig = {
  canvas: {
    outputWidth: 1080,
    outputHeight: 1440,
    dpiScale: 1,
    previewMaxWidth: 540,
    previewMaxHeight: 720,
  },
  overlay: {
    gradientHeightFraction: 0.50,
    gradientStartOpacity: 0,
    gradientEndOpacity: 1,
  },
  logo: {
    path: () => `${import.meta.env.BASE_URL}assets/ispgaya-logo.png`,
    rightMarginFraction: 0.04,
    bottomMarginFraction: 0.05,
    widthFraction: 0.16,
  },
  zoom: {
    min: 1,
    max: 4,
    step: 0.05,
    default: 1,
  },
} as const
