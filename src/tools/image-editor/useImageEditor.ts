import { useState, useCallback, useRef, useEffect } from 'react'
import { imageEditorConfig } from './config'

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

export interface UseImageEditorReturn {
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

export function useImageEditor(): UseImageEditorReturn {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sourceImageRef = useRef<HTMLImageElement | null>(null)
  const logoRef = useRef<HTMLImageElement | null>(null)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [zoom, setZoom] = useState<number>(imageEditorConfig.zoom.default)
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
    logo.src = imageEditorConfig.logo.path()
    logo.onload = () => { logoRef.current = logo }
  }, [])

  const renderToCanvas = useCallback(
    (canvas: HTMLCanvasElement, img: HTMLImageElement, currentZoom: number, currentPan: PanOffset) => {
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const { outputWidth: W, outputHeight: H } = imageEditorConfig.canvas

      const scaleToFill = Math.max(W / img.naturalWidth, H / img.naturalHeight)
      const drawW = img.naturalWidth * scaleToFill * currentZoom
      const drawH = img.naturalHeight * scaleToFill * currentZoom

      const baseX = (W - drawW) / 2
      const baseY = (H - drawH) / 2

      const clampedX = Math.min(0, Math.max(W - drawW, baseX + currentPan.x))
      const clampedY = Math.min(0, Math.max(H - drawH, baseY + currentPan.y))

      ctx.clearRect(0, 0, W, H)
      ctx.drawImage(img, clampedX, clampedY, drawW, drawH)

      const { gradientHeightFraction, gradientStartOpacity, gradientEndOpacity } = imageEditorConfig.overlay
      const gradH = H * gradientHeightFraction
      const gradY = H - gradH
      const gradient = ctx.createLinearGradient(0, gradY, 0, H)
      gradient.addColorStop(0, `rgba(0,0,0,${gradientStartOpacity})`)
      gradient.addColorStop(1, `rgba(0,0,0,${gradientEndOpacity})`)
      ctx.fillStyle = gradient
      ctx.fillRect(0, gradY, W, gradH)

      const logo = logoRef.current
      if (logo) {
        const logoW = W * imageEditorConfig.logo.widthFraction
        
        const logoH = (logo.naturalHeight / logo.naturalWidth) * logoW
        const logoX = W - logoW - W * imageEditorConfig.logo.rightMarginFraction
        const logoY = H - logoH - H * imageEditorConfig.logo.bottomMarginFraction

        const offscreen = document.createElement('canvas')
        offscreen.width = Math.ceil(logoW)
        offscreen.height = Math.ceil(logoH)
        const offCtx = offscreen.getContext('2d')!
        offCtx.drawImage(logo, 0, 0, Math.ceil(logoW), Math.ceil(logoH))
        offCtx.globalCompositeOperation = 'source-in'
        offCtx.fillStyle = '#ffffff'
        offCtx.fillRect(0, 0, Math.ceil(logoW), Math.ceil(logoH))

        ctx.drawImage(offscreen, logoX, logoY, logoW, logoH)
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
        canvas.width = imageEditorConfig.canvas.outputWidth
        canvas.height = imageEditorConfig.canvas.outputHeight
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
          canvas.width = imageEditorConfig.canvas.outputWidth
          canvas.height = imageEditorConfig.canvas.outputHeight
        }
        const resetPan = { x: 0, y: 0 }
        const resetZoom = imageEditorConfig.zoom.default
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
    const baseName = fileName ? fileName.replace(/\.[^/.]+$/, '') : 'export'
    link.download = `ispgaya-${baseName}.png`
    link.href = canvas.toDataURL('image/png', 1.0)
    link.click()
  }, [fileName])

  const resetEditor = useCallback(() => {
    sourceImageRef.current = null
    setImageLoaded(false)
    setZoom(imageEditorConfig.zoom.default)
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
