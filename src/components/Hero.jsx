import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Hero() {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center overflow-hidden">

      {/* Parallax Background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <img
          src="/bg.jpg"
          alt="background"
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.22) saturate(1.3)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/30 to-slate-950" />
      </motion.div>

      {/* Orbs */}
      <div className="absolute top-20 right-32 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-24 left-10 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 max-w-7xl mx-auto w-full px-4 pt-28 grid lg:grid-cols-2 gap-12 items-center"
      >
        <div>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-3 rounded-full border border-blue-400/25 bg-blue-500/10 px-4 py-2 text-sm text-blue-200 mb-6"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            Student at SLIIT
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl sm:text-7xl lg:text-8xl font-black leading-none tracking-tight"
          >
            Hi, I'm
            <span className="block text-gradient mt-1">Chathura</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-6 text-slate-300 text-lg leading-8 max-w-2xl"
          >
            I'm studying at <span className="text-blue-300 font-semibold">SLIIT</span>, building
            premium animated portfolios using React, Tailwind CSS, GSAP, and Framer Motion.
          </motion.p>

          {/* ✅ Buttons — View My Work, Download CV, GitHub, LinkedIn */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.38 }}
            className="mt-8 flex flex-wrap gap-3"
          >

            {/* View My Work */}
            <a
              href="#projects"
              data-magnetic
              className="rounded-full bg-blue-600 hover:bg-blue-500 px-7 py-3.5 font-semibold transition text-sm"
            >
              View My Work
            </a>

            {/* Download CV */}
            <a
              href="/Chathura-CV.pdf"
              download
              data-magnetic
              className="rounded-full border border-slate-600 hover:border-blue-400 hover:text-blue-300 px-7 py-3.5 font-semibold transition text-sm"
            >
              Download CV
            </a>

            {/* GitHub Button */}
            <a
              href="https://github.com/tharu616"
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              className="flex items-center gap-2 rounded-full border border-slate-700 hover:border-blue-400 hover:text-blue-300 px-5 py-3.5 font-semibold transition text-sm"
            >
              {/* GitHub SVG Icon */}
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
              GitHub
            </a>

            {/* LinkedIn Button */}
            <a
              href="https://linkedin.com/in/tharusha-rukshan-a47a61296"
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              className="flex items-center gap-2 rounded-full border border-slate-700 hover:border-blue-400 hover:text-blue-300 px-5 py-3.5 font-semibold transition text-sm"
            >
              {/* LinkedIn SVG Icon */}
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>

          </motion.div>
        </div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: 'backOut' }}
          whileHover={{ scale: 1.03, rotateY: 6, rotateX: -4 }}
          style={{ perspective: 1000 }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-blue-500/25 blur-2xl scale-110 z-0" />
            <div className="relative z-10 w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-blue-400/30 shadow-2xl shadow-blue-900/40">
              <img
                src="/profile.jpg"
                alt="Chathura B P T R"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass rounded-full px-5 py-2 text-sm font-semibold text-blue-200 whitespace-nowrap z-20">
              SLIIT Student 🎓
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-slate-400 text-xs"
      >
        <span>scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8 bg-gradient-to-b from-blue-400 to-transparent"
        />
      </motion.div>

    </section>
  )
}