import type { UseInstaEditorReturn } from './useInstaEditor'
import { instaEditorConfig } from './config'

interface EditorCanvasProps {
  editor: UseInstaEditorReturn
}

export default function EditorCanvas({ editor }: EditorCanvasProps) {
  const {
    canvasRef,
    imageLoaded,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleMouseLeave,
  } = editor

  if (!imageLoaded) return null

  const { previewMaxWidth, previewMaxHeight, outputWidth, outputHeight } = instaEditorConfig.canvas
  const dpiScale = ('dpiScale' in instaEditorConfig.canvas ? instaEditorConfig.canvas.dpiScale : 1) as number

  return (
    <div
      className="relative overflow-hidden border border-white/10 w-full flex justify-center bg-black/40"
      style={{ maxWidth: previewMaxWidth, maxHeight: previewMaxHeight }}
    >
      <canvas
        ref={canvasRef}
        width={outputWidth * dpiScale}
        height={outputHeight * dpiScale}
        style={{
          display: 'block',
          width: '100%',
          height: 'auto',
          cursor: 'grab',
        }}
        className="active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      />
    </div>
  )
}
