import { useEffect } from 'react'
import { usePDF } from '@react-pdf/renderer'
import NameTagDocument from './NameTagDocument'
import { useNameTags } from './useNameTags'

export default function NameTagsPage() {
  const {
    attendees,
    draftName,
    draftRole,
    setDraftName,
    setDraftRole,
    addAttendee,
    removeAttendee,
    clearAll,
  } = useNameTags()

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') addAttendee()
  }

  return (
    <div className="min-h-screen bg-slate-950 pt-16">
      <PageHeader />

      {attendees.length > 0 ? (
        <ActiveWorkspace
          attendees={attendees}
          draftName={draftName}
          draftRole={draftRole}
          onChangeName={setDraftName}
          onChangeRole={setDraftRole}
          onAdd={addAttendee}
          onKeyDown={handleKeyDown}
          onRemove={removeAttendee}
          onClearAll={clearAll}
        />
      ) : (
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 grid grid-cols-1 xl:grid-cols-[400px_1fr] gap-8">
          <aside className="space-y-px">
            <AddAttendeePanel
              draftName={draftName}
              draftRole={draftRole}
              onChangeName={setDraftName}
              onChangeRole={setDraftRole}
              onAdd={addAttendee}
              onKeyDown={handleKeyDown}
            />
          </aside>

          <section className="hidden xl:flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-white/40 text-xs font-semibold tracking-widest uppercase">Live Preview</span>
              <span className="text-white/25 text-xs">Add attendees to see the preview</span>
            </div>
            <EmptyPreview />
          </section>
        </div>
      )}
    </div>
  )
}

function ActiveWorkspace({
  attendees,
  draftName,
  draftRole,
  onChangeName,
  onChangeRole,
  onAdd,
  onKeyDown,
  onRemove,
  onClearAll,
}: {
  attendees: ReturnType<typeof useNameTags>['attendees']
  draftName: string
  draftRole: string
  onChangeName: (v: string) => void
  onChangeRole: (v: string) => void
  onAdd: () => void
  onKeyDown: (e: React.KeyboardEvent) => void
  onRemove: (id: string) => void
  onClearAll: () => void
}) {
  const [instance, updateInstance] = usePDF({ document: <NameTagDocument attendees={attendees} /> })

  useEffect(() => {
    updateInstance(<NameTagDocument attendees={attendees} />)
  }, [attendees, updateInstance])

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 grid grid-cols-1 xl:grid-cols-[400px_1fr] gap-8">
      <aside className="space-y-px">
        <AddAttendeePanel
          draftName={draftName}
          draftRole={draftRole}
          onChangeName={onChangeName}
          onChangeRole={onChangeRole}
          onAdd={onAdd}
          onKeyDown={onKeyDown}
        />
        <AttendeeList attendees={attendees} onRemove={onRemove} onClearAll={onClearAll} />

        <div className="pt-4">
          <a
            href={instance.url || '#'}
            download="name-tags-ispgaya.pdf"
            className={`flex items-center justify-center gap-3 w-full py-3.5 bg-white text-black text-xs font-semibold tracking-widest uppercase transition-transform ${
              instance.loading || !instance.url ? 'opacity-50 pointer-events-none' : 'hover:scale-[1.02] active:scale-[0.98]'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {instance.loading ? 'Preparing…' : `Download PDF · ${attendees.length} tag${attendees.length > 1 ? 's' : ''}`}
          </a>
        </div>
      </aside>

      <section className="hidden xl:flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-white/40 text-xs font-semibold tracking-widest uppercase">Live Preview</span>
        </div>
        <div className="border border-white/10 flex-1 min-h-[500px] overflow-hidden bg-white">
          {instance.url && !instance.loading ? (
            <iframe
              src={`${instance.url}#toolbar=0&navpanes=0`}
              className="w-full h-full border-0 min-h-[500px]"
              title="Name Tags Live Preview"
            />
          ) : (
            <div className="w-full h-full min-h-[500px] flex flex-col items-center justify-center gap-3 bg-slate-950">
              <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              <p className="text-white/40 text-xs tracking-widest uppercase">Generating PDF Preview…</p>
            </div>
          )}
        </div>
      </section>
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
        <h1 className="text-3xl font-extrabold tracking-widest uppercase text-white">Name Tag Generator</h1>
        <p className="text-white/40 text-xs tracking-wide mt-1">A4 · 595 × 842 pt · Foldable tent tag (340 × 425 pt) · PDF download</p>
      </div>
    </div>
  )
}

interface AddAttendeePanelProps {
  draftName: string
  draftRole: string
  onChangeName: (v: string) => void
  onChangeRole: (v: string) => void
  onAdd: () => void
  onKeyDown: (e: React.KeyboardEvent) => void
}

function AddAttendeePanel({ draftName, draftRole, onChangeName, onChangeRole, onAdd, onKeyDown }: AddAttendeePanelProps) {
  return (
    <div className="border border-white/10 p-6 space-y-4">
      <h2 className="text-white/40 text-xs font-semibold uppercase tracking-widest">Add Attendee</h2>

      <Field label="Full name">
        <input
          id="attendee-name-input"
          type="text"
          value={draftName}
          onChange={(e) => onChangeName(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="e.g. Gabriel David"
          className="form-input"
        />
      </Field>

      <Field label="Role (optional)">
        <input
          id="attendee-role-input"
          type="text"
          value={draftRole}
          onChange={(e) => onChangeRole(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="e.g. Administrador Executivo do INESC TEC"
          className="form-input"
        />
      </Field>

      <button
        id="add-attendee-btn"
        onClick={onAdd}
        disabled={!draftName.trim()}
        className="w-full py-2.5 border border-white/20 text-white text-xs font-semibold tracking-widest uppercase hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-200"
      >
        Add ↵
      </button>
    </div>
  )
}

interface AttendeeListProps {
  attendees: ReturnType<typeof useNameTags>['attendees']
  onRemove: (id: string) => void
  onClearAll: () => void
}

function AttendeeList({ attendees, onRemove, onClearAll }: AttendeeListProps) {
  if (attendees.length === 0) return null

  return (
    <div className="border border-white/10 border-t-0 p-6 space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-white/40 text-xs font-semibold uppercase tracking-widest">
          Attendees · {attendees.length}
        </h2>
        <button
          id="clear-all-btn"
          onClick={onClearAll}
          className="text-white/30 hover:text-white/70 text-xs font-medium tracking-wide transition-colors"
        >
          Clear all
        </button>
      </div>

      <ul className="space-y-1 max-h-64 overflow-y-auto">
        {attendees.map((attendee) => (
          <li
            key={attendee.id}
            className="flex items-center justify-between border-b border-white/5 py-2.5 group"
          >
            <div>
              <p className="text-white text-sm font-medium">{attendee.name}</p>
              {attendee.role && <p className="text-white/35 text-xs">{attendee.role}</p>}
            </div>
            <button
              onClick={() => onRemove(attendee.id)}
              className="text-white/20 hover:text-white/60 transition-colors ml-4 flex-shrink-0"
              aria-label={`Remove ${attendee.name}`}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-white/40 text-xs font-semibold uppercase tracking-wider">{label}</label>
      {children}
    </div>
  )
}

function EmptyPreview() {
  return (
    <div className="flex-1 min-h-[500px] border border-dashed border-white/10 flex flex-col items-center justify-center text-center p-12">
      <svg className="w-8 h-8 text-white/15 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      <p className="text-white/25 text-xs tracking-wide">Add at least one attendee to see the PDF preview</p>
    </div>
  )
}
