import type { UseImageEditorReturn } from './useImageEditor'
import { imageEditorConfig } from './config'

interface EditorCanvasProps {
  editor: UseImageEditorReturn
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

  const { previewMaxWidth, previewMaxHeight, outputWidth, outputHeight } = imageEditorConfig.canvas

  return (
    <div
      className="relative overflow-hidden border border-white/10 w-full"
      style={{ maxWidth: previewMaxWidth, maxHeight: previewMaxHeight }}
    >
      <canvas
        ref={canvasRef}
        width={outputWidth}
        height={outputHeight}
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
