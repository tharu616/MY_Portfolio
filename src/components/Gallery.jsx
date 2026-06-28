import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const panels = [
  { num: '01', title: 'Design', body: 'Strong typography, layered glass cards, and visual clarity as the foundation.' },
  { num: '02', title: 'Motion', body: 'GSAP-driven sequences that turn your scroll into a guided story.' },
  { num: '03', title: 'Interaction', body: 'Custom cursor, magnetic buttons, hover depth — making users feel your site.' },
  { num: '04', title: 'Identity', body: 'Your portfolio should reflect who you are, not just what you have done.' },
]

export default function Gallery() {
  const wrapRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    if (window.innerWidth < 768) return

    const ctx = gsap.context(() => {
      gsap.to(trackRef.current, {
        xPercent: -100 * (panels.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: wrapRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (panels.length - 1),
          end: () => '+=' + trackRef.current.offsetWidth,
        },
      })
    }, wrapRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="gallery" className="py-24 px-4">
      <div className="max-w-7xl mx-auto mb-10">
        <p className="section-tag">Scrollytelling</p>
        <h2 className="reveal-up text-4xl md:text-6xl font-black tracking-tight leading-none">Horizontal story</h2>
        <p className="text-slate-400 mt-4 max-w-xl leading-8 reveal-up">Scroll down to move through each story panel horizontally.</p>
      </div>

      <div ref={wrapRef} className="overflow-hidden">
        <div ref={trackRef} className="flex" style={{ width: `${panels.length * 100}vw` }}>
          {panels.map((p) => (
            <div key={p.num} className="flex items-center justify-center" style={{ width: '100vw', minHeight: '70vh' }}>
              <div className="glass rounded-3xl p-10 md:p-14 w-full max-w-2xl mx-4">
                <span className="inline-flex mb-5 rounded-full border border-blue-400/30 bg-blue-500/08 px-4 py-1.5 text-sm text-blue-300 font-semibold">
                  {p.num}
                </span>
                <h3 className="text-4xl md:text-6xl font-black tracking-tight">{p.title}</h3>
                <p className="text-slate-300 mt-5 text-lg leading-8 max-w-md">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}