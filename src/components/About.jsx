export default function About() {
  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <p className="section-tag">About</p>
        <h2 className="reveal-up text-4xl md:text-6xl font-black tracking-tight max-w-2xl leading-none">
          Discipline, creativity, and code.
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <div className="glass rounded-3xl p-8 reveal-up card-hover">
            <h3 className="text-2xl font-bold mb-4">Who I Am</h3>
            <p className="text-slate-300 leading-8">
              I'm <span className="text-blue-300 font-semibold">Tharusha Rukshan</span>, a highly
              structured and disciplined 2nd-year IT undergraduate at{' '}
              <span className="text-blue-300 font-semibold">SLIIT</span>, specializing in{' '}
              <span className="text-blue-300 font-semibold">Interactive Media</span>. I'm focused
              on mastering digital film production, UI/UX design, and 2D/3D animation.
            </p>
          </div>

          <div className="glass rounded-3xl p-8 reveal-up card-hover">
            <h3 className="text-2xl font-bold mb-4">Beyond the Screen</h3>
            <p className="text-slate-300 leading-8">
              I'm an <span className="text-blue-300 font-semibold">International Gold Medalist</span>{' '}
              in Karate — 1st Dan Black Belt, Sri Lanka Karate-Do Federation. My martial arts
              background has sharpened my commitment to excellence, resilience, and discipline in
              every professional endeavor.
            </p>
          </div>

          <div className="glass rounded-3xl p-8 reveal-up card-hover md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Career Objective</h3>
            <p className="text-slate-300 leading-8 max-w-4xl">
              To evolve into a versatile <span className="text-blue-300 font-semibold">Interactive Media professional</span>{' '}
              by merging technical IT skills with creative digital solutions. I aim to contribute
              effectively to high-impact projects in film production, games technology, and
              user-centric design — while continuously expanding my innovative range.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}