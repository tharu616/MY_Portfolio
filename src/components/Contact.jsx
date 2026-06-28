import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const { name, email, message } = formData

    // WhatsApp message format
    const whatsappMessage = 
`👋 Hello Tharusha!

📛 Name: ${name}
📧 Email: ${email}

💬 Message:
${message}

— Sent via your Portfolio`

    // Your WhatsApp number — country code + number (no + sign, no spaces)
    const phoneNumber = '94771535759'

    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage)

    // Open WhatsApp
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    window.open(whatsappURL, '_blank')

    // Show success state
    setSent(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8">

        {/* Left — Info */}
        <div className="glass rounded-3xl p-8 md:p-12 reveal-up card-hover">
          <p className="section-tag">Contact</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mt-2">
            Let's create something memorable.
          </h2>
          <p className="text-slate-300 mt-6 leading-8">
            Open to internships, creative projects, and collaborations. Fill the form and it'll
            go straight to my <span className="text-green-400 font-semibold">WhatsApp</span>! 💬
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3 text-slate-300">
              <span className="w-9 h-9 rounded-full bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-blue-300">
                👤
              </span>
              <span>Tharusha Rukshan</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <span className="w-9 h-9 rounded-full bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-blue-300">
                🎓
              </span>
              <span>SLIIT — Interactive Media</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <span className="w-9 h-9 rounded-full bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-blue-300">
                📧
              </span>
              <a href="mailto:tharusharukshan573@gmail.com"
                className="hover:text-blue-300 transition">
                tharusharukshan573@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <span className="w-9 h-9 rounded-full bg-green-500/10 border border-green-400/20 flex items-center justify-center">
                📱
              </span>
              <a href="https://wa.me/94771535759"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green-400 transition">
                +94 77 153 5759 (WhatsApp)
              </a>
            </div>
          </div>

          {/* Direct WhatsApp Button */}
          <a
            href="https://wa.me/94771535759"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-green-600 hover:bg-green-500 px-6 py-3.5 font-semibold transition text-sm"
          >
            {/* WhatsApp Icon */}
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Chat on WhatsApp
          </a>
        </div>

        {/* Right — Form */}
        <div className="glass rounded-3xl p-8 md:p-12 reveal-up card-hover">
          <h3 className="text-2xl font-bold mb-2">Send a message</h3>
          <p className="text-slate-400 text-sm mb-8">
            This will open WhatsApp with your message pre-filled ✅
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-slate-400 mb-2">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your name"
                className="w-full rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-blue-400 transition placeholder-slate-600"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-2">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
                className="w-full rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-blue-400 transition placeholder-slate-600"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-2">Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Write your message here..."
                className="w-full rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-white outline-none focus:border-blue-400 transition resize-none placeholder-slate-600"
              />
            </div>

            <button
              type="submit"
              data-magnetic
              className="w-full rounded-full bg-green-600 hover:bg-green-500 py-4 font-semibold transition flex items-center justify-center gap-3 text-sm"
            >
              {sent ? (
                <>✅ Opening WhatsApp...</>
              ) : (
                <>
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Send via WhatsApp
                </>
              )}
            </button>
          </form>
        </div>

      </div>
    </section>
  )
}