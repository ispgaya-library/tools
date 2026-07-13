import { Link } from 'react-router-dom'

const tools = [
  {
    id: 'name-tags',
    to: '/name-tags',
    title: 'Name Tag Generator',
    subtitle: 'PDF Meeting Labels',
    description:
      'Generate pixel-perfect PDF name tags for meetings and events. Supports custom fonts, multi-line text wrapping, and instant download.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2" />
      </svg>
    ),
    tag: 'PDF Export',
    tagColor: 'bg-white/10 text-white/70',
  },
  {
    id: 'image-editor',
    to: '/image-editor',
    title: 'website format',
    subtitle: 'Express Branding Tool',
    description:
      'Quickly crop, zoom, and apply the ISPGAYA branding overlay on any image. Automatic gradient fade and logo compositing with one-click download.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    tag: 'Canvas Export',
    tagColor: 'bg-white/10 text-white/70',
  },
  {
    id: 'insta-editor',
    to: '/insta-editor',
    title: 'insta format',
    subtitle: 'Instagram Post Tool',
    description:
      'Format and crop any image directly to 1080 × 1440 portrait for Instagram. Automatic ISPGAYA branding overlay and gradient fade with one-click PNG download.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    tag: '1080 × 1440',
    tagColor: 'bg-white/10 text-white/70',
  },
]

export default function HomePage() {
  return (
    <main className="relative min-h-screen w-full bg-slate-950 flex flex-col">
      <section className="relative flex-1 flex flex-col min-h-screen w-full overflow-hidden">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${import.meta.env.BASE_URL}assets/bem-vindos-estudantes-ispgaya.webp")` }}
        />

        <div className="absolute inset-0 z-0 pointer-events-none bg-black/40" />
        <div className="absolute inset-0 z-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.8)]" />
        <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-black/60 via-transparent to-black/90" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 w-full flex flex-col items-start justify-center flex-1 mt-16">
          <span className="inline-flex items-center gap-3 text-white/60 text-xs font-semibold tracking-widest uppercase mb-6">
            <span className="w-8 h-px bg-white/40" />
            Internal Tools
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-widest uppercase text-white max-w-3xl leading-tight">
            Things but easier
          </h1>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 w-full pb-20">
          <div className="mb-8">
            <h2 className="text-white/60 text-xs font-semibold tracking-widest uppercase">Available Tools</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {tools.map((tool) => (
              <Link
                key={tool.id}
                to={tool.to}
                className="group block border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition-all duration-300 p-8"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="text-white/70 group-hover:text-white transition-colors">
                    {tool.icon}
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 ${tool.tagColor}`}>
                    {tool.tag}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold tracking-wide uppercase text-white mb-1">{tool.title}</h3>
                <p className="text-white/50 text-xs font-semibold tracking-widest uppercase mb-4">{tool.subtitle}</p>
                <p className="text-white/60 text-sm leading-relaxed font-light">{tool.description}</p>

                <div className="mt-8 flex items-center gap-2 text-white/50 text-xs font-semibold tracking-widest uppercase group-hover:text-white group-hover:gap-3 transition-all duration-300">
                  <span>Open tool</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
