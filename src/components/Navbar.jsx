import { useState, useEffect } from 'react'

const links = ['about', 'education', 'skills', 'projects', 'gallery', 'contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 pt-4">
      <nav className={`glass max-w-7xl mx-auto rounded-2xl px-5 md:px-8 py-4 flex items-center justify-between transition-all ${scrolled ? 'shadow-xl shadow-black/40' : ''}`}>
        
        <a href="#home" data-magnetic className="text-xl font-black tracking-tight">
          Chathura<span className="text-blue-400">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm text-slate-300">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l}`} data-magnetic className="hover:text-white transition capitalize">{l}</a>
            </li>
          ))}
        </ul>
        <button onClick={() => setOpen(!open)} className="md:hidden border border-slate-700 rounded-xl px-4 py-2 text-sm" data-magnetic>
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>

      {open && (
        <div className="md:hidden max-w-7xl mx-auto mt-3 glass rounded-2xl p-5 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l} href={`#${l}`} onClick={() => setOpen(false)}
              className="capitalize text-slate-200 hover:text-white transition">{l}</a>
          ))}
         
        </div>
      )}
    </header>
  )
}