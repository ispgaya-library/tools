import { useState, useCallback, useRef, useEffect } from 'react'
import { instaEditorConfig } from './config'

interface PanOffset {
  x: number
  y: number
}

interface DragState {
  isDragging: boolean
  startX: number
  startY: number
  startPanX: number
  startPanY: number
}

export interface UseInstaEditorReturn {
  canvasRef: React.RefObject<HTMLCanvasElement>
  imageLoaded: boolean
  zoom: number
  fileName: string | null
  handleFileUpload: (file: File) => void
  handleZoomChange: (value: number) => void
  handleMouseDown: (e: React.MouseEvent<HTMLCanvasElement>) => void
  handleMouseMove: (e: React.MouseEvent<HTMLCanvasElement>) => void
  handleMouseUp: () => void
  handleMouseLeave: () => void
  downloadResult: () => void
  resetEditor: () => void
}

export function useInstaEditor(): UseInstaEditorReturn {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sourceImageRef = useRef<HTMLImageElement | null>(null)
  const logoRef = useRef<HTMLImageElement | null>(null)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [zoom, setZoom] = useState<number>(instaEditorConfig.zoom.default)
  const [pan, setPan] = useState<PanOffset>({ x: 0, y: 0 })
  const [fileName, setFileName] = useState<string | null>(null)
  const dragStateRef = useRef<DragState>({
    isDragging: false,
    startX: 0,
    startY: 0,
    startPanX: 0,
    startPanY: 0,
  })

  useEffect(() => {
    const logo = new Image()
    logo.crossOrigin = 'anonymous'
    logo.src = instaEditorConfig.logo.path()
    logo.onload = () => { logoRef.current = logo }
  }, [])

  const renderToCanvas = useCallback(
    (canvas: HTMLCanvasElement, img: HTMLImageElement, currentZoom: number, currentPan: PanOffset) => {
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const dpiScale = ('dpiScale' in instaEditorConfig.canvas ? instaEditorConfig.canvas.dpiScale : 1) as number
      const W = instaEditorConfig.canvas.outputWidth * dpiScale
      const H = instaEditorConfig.canvas.outputHeight * dpiScale

      const scaleToFill = Math.max(W / img.naturalWidth, H / img.naturalHeight)
      const drawW = img.naturalWidth * scaleToFill * currentZoom
      const drawH = img.naturalHeight * scaleToFill * currentZoom

      const baseX = (W - drawW) / 2
      const baseY = (H - drawH) / 2

      const previewScaleRatio = instaEditorConfig.canvas.outputWidth / instaEditorConfig.canvas.previewMaxWidth
      const panScaleFactor = canvas.clientWidth ? (W / canvas.clientWidth) : (dpiScale * previewScaleRatio)

      const clampedX = Math.min(0, Math.max(W - drawW, baseX + currentPan.x * panScaleFactor))
      const clampedY = Math.min(0, Math.max(H - drawH, baseY + currentPan.y * panScaleFactor))

      ctx.clearRect(0, 0, W, H)
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(img, clampedX, clampedY, drawW, drawH)

      const { gradientHeightFraction, gradientStartOpacity, gradientEndOpacity } = instaEditorConfig.overlay
      const gradH = H * gradientHeightFraction
      const gradY = H - gradH
      const gradient = ctx.createLinearGradient(0, gradY, 0, H)
      gradient.addColorStop(0, `rgba(0,0,0,${gradientStartOpacity})`)
      gradient.addColorStop(1, `rgba(0,0,0,${gradientEndOpacity})`)
      ctx.fillStyle = gradient
      ctx.fillRect(0, gradY, W, gradH)

      const logo = logoRef.current
      if (logo && logo.naturalWidth > 0 && logo.naturalHeight > 0) {
        const logoW = W * instaEditorConfig.logo.widthFraction
        const logoH = (logo.naturalHeight / logo.naturalWidth) * logoW
        const logoX = W - logoW - W * instaEditorConfig.logo.rightMarginFraction
        const logoY = H - logoH - H * instaEditorConfig.logo.bottomMarginFraction

        const offscreen = document.createElement('canvas')
        offscreen.width = logo.naturalWidth
        offscreen.height = logo.naturalHeight
        const offCtx = offscreen.getContext('2d')!
        offCtx.drawImage(logo, 0, 0, logo.naturalWidth, logo.naturalHeight)
        offCtx.globalCompositeOperation = 'source-in'
        offCtx.fillStyle = '#ffffff'
        offCtx.fillRect(0, 0, logo.naturalWidth, logo.naturalHeight)

        let currentCanvas = offscreen
        while (currentCanvas.width > logoW * 2 && currentCanvas.height > logoH * 2) {
          const stepW = Math.max(Math.floor(currentCanvas.width / 2), Math.ceil(logoW))
          const stepH = Math.max(Math.floor(currentCanvas.height / 2), Math.ceil(logoH))
          const stepCanvas = document.createElement('canvas')
          stepCanvas.width = stepW
          stepCanvas.height = stepH
          const stepCtx = stepCanvas.getContext('2d')!
          stepCtx.imageSmoothingEnabled = true
          stepCtx.imageSmoothingQuality = 'high'
          stepCtx.drawImage(currentCanvas, 0, 0, stepW, stepH)
          currentCanvas = stepCanvas
        }

        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = 'high'
        ctx.drawImage(currentCanvas, logoX, logoY, logoW, logoH)
      }
    },
    [],
  )

  const redraw = useCallback(
    (newZoom?: number, newPan?: PanOffset) => {
      const canvas = canvasRef.current
      const img = sourceImageRef.current
      if (!canvas || !img) return
      renderToCanvas(canvas, img, newZoom ?? zoom, newPan ?? pan)
    },
    [zoom, pan, renderToCanvas],
  )

  useEffect(() => {
    if (imageLoaded) {
      const canvas = canvasRef.current
      if (canvas) {
        const dpiScale = ('dpiScale' in instaEditorConfig.canvas ? instaEditorConfig.canvas.dpiScale : 1) as number
        canvas.width = instaEditorConfig.canvas.outputWidth * dpiScale
        canvas.height = instaEditorConfig.canvas.outputHeight * dpiScale
      }
      redraw()
    }
  }, [imageLoaded, redraw])

  const handleFileUpload = useCallback((file: File) => {
    const reader = new FileReader()
    reader.onload = (event) => {
      const img = new Image()
      img.onload = () => {
        sourceImageRef.current = img
        const canvas = canvasRef.current
        if (canvas) {
          const dpiScale = ('dpiScale' in instaEditorConfig.canvas ? instaEditorConfig.canvas.dpiScale : 1) as number
          canvas.width = instaEditorConfig.canvas.outputWidth * dpiScale
          canvas.height = instaEditorConfig.canvas.outputHeight * dpiScale
        }
        const resetPan = { x: 0, y: 0 }
        const resetZoom = instaEditorConfig.zoom.default
        setPan(resetPan)
        setZoom(resetZoom)
        setFileName(file.name.replace(/\.[^/.]+$/, ''))
        setImageLoaded(true)
        if (canvas) renderToCanvas(canvas, img, resetZoom, resetPan)
      }
      img.src = event.target?.result as string
    }
    reader.readAsDataURL(file)
  }, [renderToCanvas])

  const handleZoomChange = useCallback(
    (value: number) => {
      setZoom(value)
      redraw(value, pan)
    },
    [pan, redraw],
  )

  const handleMouseDown = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    dragStateRef.current = {
      isDragging: true,
      startX: e.clientX,
      startY: e.clientY,
      startPanX: pan.x,
      startPanY: pan.y,
    }
  }, [pan])

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const drag = dragStateRef.current
      if (!drag.isDragging) return
      const newPan: PanOffset = {
        x: drag.startPanX + (e.clientX - drag.startX),
        y: drag.startPanY + (e.clientY - drag.startY),
      }
      setPan(newPan)
      redraw(zoom, newPan)
    },
    [zoom, redraw],
  )

  const handleMouseUp = useCallback(() => {
    dragStateRef.current.isDragging = false
  }, [])

  const handleMouseLeave = useCallback(() => {
    dragStateRef.current.isDragging = false
  }, [])

  const downloadResult = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement('a')
    const baseName = fileName ? fileName.replace(/\.[^/.]+$/, '') : 'insta'
    link.download = `ispgaya-insta-${baseName}.png`
    link.href = canvas.toDataURL('image/png', 1.0)
    link.click()
  }, [fileName])

  const resetEditor = useCallback(() => {
    sourceImageRef.current = null
    setImageLoaded(false)
    setZoom(instaEditorConfig.zoom.default)
    setPan({ x: 0, y: 0 })
    setFileName(null)
    const canvas = canvasRef.current
    if (canvas) {
      const ctx = canvas.getContext('2d')
      ctx?.clearRect(0, 0, canvas.width, canvas.height)
    }
  }, [])

  return {
    canvasRef,
    imageLoaded,
    zoom,
    fileName,
    handleFileUpload,
    handleZoomChange,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleMouseLeave,
    downloadResult,
    resetEditor,
  }
}
