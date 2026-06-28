const skills = [
  {
    num: '01',
    name: 'JavaScript',
    desc: 'Frontend interactivity, animations, and modern web logic.',
  },
  {
    num: '02',
    name: 'HTML5 & CSS3',
    desc: 'Semantic structure and responsive styling for the web.',
  },
  {
    num: '03',
    name: 'Java (J2SE)',
    desc: 'Object-oriented programming and application development.',
  },
  {
    num: '04',
    name: 'Python',
    desc: 'Scripting, data handling, and automation.',
  },
  {
    num: '05',
    name: 'Digital Film Production',
    desc: 'Shooting, editing, and storytelling through video media.',
  },
  {
    num: '06',
    name: '2D Animation',
    desc: 'Character and motion design for digital multimedia.',
  },
  {
    num: '07',
    name: 'UI/UX Design',
    desc: 'User-centric interface design and visual prototyping.',
  },
  {
    num: '08',
    name: 'Adobe Creative Suite',
    desc: 'Photoshop, Premiere, and Illustrator for creative work.',
  },
  {
    num: '09',
    name: 'Photography',
    desc: 'Composition, lighting, and digital photo production.',
  },
  {
    num: '10',
    name: 'React & Tailwind',
    desc: 'Component-based UI development with modern styling.',
  },
  {
    num: '11',
    name: 'GSAP & Framer Motion',
    desc: 'Scroll animations, parallax, and premium web motion.',
  },
  {
    num: '12',
    name: 'Database (DBMS)',
    desc: 'Fundamental knowledge in database management systems.',
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <p className="section-tag">Skills</p>
        <h2 className="reveal-up text-4xl md:text-6xl font-black tracking-tight leading-none">
          Tools & expertise
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {skills.map((s, i) => (
            <div
              key={s.num}
              className="glass rounded-3xl p-6 reveal-up card-hover"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <p className="text-blue-400 font-bold text-sm mb-3">{s.num}</p>
              <h3 className="text-lg font-bold mb-2">{s.name}</h3>
              <p className="text-slate-300 text-sm leading-7">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}