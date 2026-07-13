import { useCallback } from 'react'
import { useInstaEditor } from './useInstaEditor'
import EditorCanvas from './EditorCanvas'
import { instaEditorConfig } from './config'

export default function InstaEditorPage() {
  const editor = useInstaEditor()

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      const file = e.dataTransfer.files[0]
      if (file && file.type.startsWith('image/')) {
        editor.handleFileUpload(file)
      }
    },
    [editor],
  )

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
  }, [])

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) editor.handleFileUpload(file)
    },
    [editor],
  )

  return (
    <div className="min-h-screen bg-slate-950 pt-16">
      <PageHeader />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 flex flex-col gap-8">
        {!editor.imageLoaded ? (
          <DropZone onDrop={handleDrop} onDragOver={handleDragOver} onInputChange={handleInputChange} />
        ) : (
          <EditorWorkspace editor={editor} onNewFile={handleDrop} onInputChange={handleInputChange} />
        )}
      </div>
    </div>
  )
}

function PageHeader() {
  return (
    <div className="border-b border-white/10 px-6 lg:px-10 py-8">
      <div className="max-w-7xl mx-auto">
        <span className="inline-flex items-center gap-3 text-white/40 text-xs font-semibold tracking-widest uppercase mb-3">
          <span className="w-6 h-px bg-white/30" />
          Tool
        </span>
        <h1 className="text-3xl font-extrabold tracking-widest uppercase text-white">Insta Post Format</h1>
        <p className="text-white/40 text-xs tracking-wide mt-1">1080 × 1440 · Gradient fade + ISPGAYA logo overlay · PNG download</p>
      </div>
    </div>
  )
}

interface DropZoneProps {
  onDrop: (e: React.DragEvent<HTMLDivElement>) => void
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

function DropZone({ onDrop, onDragOver, onInputChange }: DropZoneProps) {
  return (
    <div
      id="insta-drop-zone"
      onDrop={onDrop}
      onDragOver={onDragOver}
      className="border border-dashed border-white/15 p-24 flex flex-col items-center justify-center gap-5 hover:border-white/30 hover:bg-white/[0.02] transition-all duration-300 cursor-pointer group"
      onClick={() => document.getElementById('file-input-insta')?.click()}
    >
      <svg className="w-10 h-10 text-white/20 group-hover:text-white/40 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
      <div className="text-center">
        <p className="text-white/70 font-semibold text-sm mb-1 tracking-wide">Drop an image here</p>
        <p className="text-white/30 text-xs tracking-wide">or click to browse · JPG, PNG, WebP</p>
      </div>
      <input
        id="file-input-insta"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={onInputChange}
      />
    </div>
  )
}

interface EditorWorkspaceProps {
  editor: ReturnType<typeof useInstaEditor>
  onNewFile: (e: React.DragEvent<HTMLDivElement>) => void
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

function EditorWorkspace({ editor, onInputChange }: EditorWorkspaceProps) {
  const { zoom, handleZoomChange, downloadResult, resetEditor, fileName } = editor

  return (
    <div className="flex flex-col xl:flex-row gap-8">
      <div className="flex flex-col gap-3 flex-1">
        <div className="flex items-center justify-between">
          <span className="text-white/35 text-xs tracking-wide">
            {fileName}
            <span className="ml-2 text-white/20">· drag to reposition</span>
          </span>
          <button
            id="change-insta-btn"
            onClick={() => document.getElementById('file-input-insta-editor')?.click()}
            className="text-white/40 hover:text-white text-xs font-semibold tracking-widest uppercase transition-colors"
          >
            Change
          </button>
          <input
            id="file-input-insta-editor"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={onInputChange}
          />
        </div>

        <EditorCanvas editor={editor} />
      </div>

      <aside className="xl:w-64 space-y-px">
        <div className="border border-white/10 p-6 space-y-6">
          <h2 className="text-white/40 text-xs font-semibold uppercase tracking-widest">Controls</h2>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-white/40 text-xs font-semibold uppercase tracking-wider">
                Zoom
              </label>
              <span className="text-white/50 text-xs font-mono">
                {zoom.toFixed(2)}×
              </span>
            </div>
            <input
              id="insta-zoom-slider"
              type="range"
              min={instaEditorConfig.zoom.min}
              max={instaEditorConfig.zoom.max}
              step={instaEditorConfig.zoom.step}
              value={zoom}
              onChange={(e) => handleZoomChange(Number(e.target.value))}
              className="w-full h-px bg-white/20 appearance-none cursor-pointer accent-white"
            />
            <div className="flex justify-between text-white/20 text-xs">
              <span>{instaEditorConfig.zoom.min}×</span>
              <span>{instaEditorConfig.zoom.max}×</span>
            </div>
          </div>

          <div className="space-y-2.5 pt-3 border-t border-white/10">
            <InfoRow label="Output" value="1080 × 1440 px" />
            <InfoRow label="Format" value="PNG" />
            <InfoRow label="Overlay" value="Bottom 38% fade" />
            <InfoRow label="Logo" value="Bottom-right" />
          </div>
        </div>

        <button
          id="insta-download-btn"
          onClick={downloadResult}
          className="flex items-center justify-center gap-3 w-full py-3.5 bg-white text-black text-xs font-semibold tracking-widest uppercase transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download PNG
        </button>

        <button
          id="insta-reset-btn"
          onClick={resetEditor}
          className="w-full py-3 border border-white/10 text-white/35 hover:text-white/70 hover:border-white/20 text-xs font-semibold tracking-widest uppercase transition-all duration-200"
        >
          Start over
        </button>
      </aside>
    </div>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-white/30 text-xs tracking-wide">{label}</span>
      <span className="text-white/55 text-xs font-medium">{value}</span>
    </div>
  )
}
