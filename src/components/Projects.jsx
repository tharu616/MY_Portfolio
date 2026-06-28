const projects = [
  { id: '01', title: 'Animated Portfolio', desc: 'Premium one-page portfolio with hero animation, parallax background, profile image, magnetic buttons, and scroll storytelling.', tags: ['React', 'GSAP', 'Tailwind'], span: 'lg:col-span-7', img: '' },
  { id: '02', title: 'Landing Page', desc: 'A modern product landing page with scroll reveals and clean visual identity.', tags: ['HTML5', 'CSS'], span: 'lg:col-span-5', img: '' },
  { id: '03', title: 'UI Study', desc: 'Hover motion, spacing, and visual rhythm experiment.', tags: ['Framer Motion'], span: 'lg:col-span-4', img: '' },
  { id: '04', title: 'Project Gallery', desc: 'Card-based gallery with image display and modern framing.', tags: ['React'], span: 'lg:col-span-4', img: '' },
  { id: '05', title: 'Scroll Motion', desc: 'Timeline-based entrance animations using GSAP.', tags: ['GSAP'], span: 'lg:col-span-4', img: '' },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <p className="section-tag">Projects</p>
        <h2 className="reveal-up text-4xl md:text-6xl font-black tracking-tight leading-none">Featured Work</h2>
        <div className="grid lg:grid-cols-12 gap-5 mt-12">
          {projects.map((p) => (
            <article key={p.id} className={`glass rounded-3xl p-6 reveal-up hover:-translate-y-2 transition-transform duration-300 ${p.span}`}>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 h-48 flex items-center justify-center text-2xl font-black text-blue-400/50 mb-6">
                {p.id}
              </div>
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="text-slate-300 text-sm mt-2 leading-7">{p.desc}</p>
              <div className="flex gap-2 flex-wrap mt-4">
                {p.tags.map(t => (
                  <span key={t} className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}