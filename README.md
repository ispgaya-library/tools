# ISPGAYA Internal Tools

A Vite + React + TypeScript + Tailwind CSS platform for ISPGAYA staff productivity tools.

## Setup

```bash
npm install      # installs deps + auto-copies the hero image to public/assets/
npm run dev      # starts dev server at http://localhost:5173
```

## Tools

| Tool | Route | Description |
|---|---|---|
| Name Tag Generator | `/name-tags` | Generate A6 PDF name tags for meetings |
| website format | `/image-editor` | Crop, zoom, apply branding overlay, download PNG |

## Architecture

```
src/
├── components/       # Shared UI (Navbar)
├── pages/            # Route-level pages (HomePage)
├── router/           # Route definitions
└── tools/
    ├── name-tags/    # config.ts · useNameTags.ts · NameTagDocument.tsx · NameTagsPage.tsx
    └── image-editor/ # config.ts · useImageEditor.ts · EditorCanvas.tsx · ImageEditorPage.tsx
```