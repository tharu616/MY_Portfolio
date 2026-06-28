export default function Education() {
  const education = [
    {
      year: '2024 – Present',
      degree: 'BSc (Hons) in Information Technology',
      school: 'SLIIT',
      detail: '2nd Year (Semester 2) — Specializing in Interactive Media',
      focus: [
        'Digital Film Production & Photography',
        '2D Animation & Digital Multimedia',
        'Upcoming: 3D Modelling, Machine Learning in Image Manipulation',
      ],
      current: true,
    },
    {
      year: '2022',
      degree: 'G.C.E. Advanced Level',
      school: 'Tissa Central College, Kalutara',
      detail: 'Combined Mathematics (C) · Physics (C) · ICT (S)',
      focus: [],
      current: false,
    },
    {
      year: '2019',
      degree: 'G.C.E. Ordinary Level',
      school: 'Tissa Central College, Kalutara',
      detail: '',
      focus: [],
      current: false,
    },
  ]

  return (
    <section id="education" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <p className="section-tag">Education</p>
        <h2 className="reveal-up text-4xl md:text-6xl font-black tracking-tight leading-none">
          Academic background
        </h2>

        <div className="mt-12 space-y-6">
          {education.map((e, i) => (
            <div key={i} className="glass rounded-3xl p-8 md:p-10 reveal-up card-hover">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-black">{e.school}</h3>
                  <p className="text-blue-300 font-semibold mt-2">{e.degree}</p>
                  {e.detail && (
                    <p className="text-slate-400 mt-2 text-sm">{e.detail}</p>
                  )}
                  {e.focus.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {e.focus.map((f, j) => (
                        <li key={j} className="flex items-start gap-2 text-slate-300 text-sm leading-7">
                          <span className="text-blue-400 mt-1">◆</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className={`inline-flex h-fit rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap ${
                  e.current
                    ? 'border border-blue-400/25 bg-blue-500/10 text-blue-200'
                    : 'border border-slate-700 text-slate-400'
                }`}>
                  {e.year}
                </div>
              </div>
            </div>
          ))}

          {/* Certification */}
          <div className="glass rounded-3xl p-8 reveal-up card-hover">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold">Java Application Development using Java SE</h3>
                <p className="text-blue-300 font-semibold mt-1">UCSC Certification</p>
              </div>
              <div className="inline-flex h-fit rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-400 whitespace-nowrap">
                2023
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}