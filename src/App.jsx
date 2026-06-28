import './index.css'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import useLenis from './hooks/useLenis'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useLenis()

  const cursorDot = useRef(null)
  const cursorRing = useRef(null)

  useEffect(() => {
    const dot = cursorDot.current
    const ring = cursorRing.current
    if (!dot || !ring) return

    const move = (e) => {
      gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.08 })
      gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.28, ease: 'power3.out' })
    }

    window.addEventListener('mousemove', move)

    const magnetics = document.querySelectorAll('[data-magnetic]')
    magnetics.forEach((el) => {
      el.addEventListener('mouseenter', () => ring.classList.add('hovered'))
      el.addEventListener('mouseleave', () => {
        ring.classList.remove('hovered')
        gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.4)' })
      })
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect()
        const x = (e.clientX - rect.left - rect.width / 2) * 0.2
        const y = (e.clientY - rect.top - rect.height / 2) * 0.2
        gsap.to(el, { x, y, duration: 0.3, ease: 'power2.out' })
      })
    })

    return () => window.removeEventListener('mousemove', move)
  }, [])

  useEffect(() => {
    gsap.utils.toArray('.reveal-up').forEach((el) => {
      gsap.to(el, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      })
    })
  }, [])

  return (
    <>
      <div className="cursor-dot" ref={cursorDot} />
      <div className="cursor-ring" ref={cursorRing} />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}