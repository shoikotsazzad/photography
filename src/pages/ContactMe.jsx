import { useState } from 'react'
import { Link } from 'react-router-dom'

const gold   = '#8B7A30'
const dark   = '#2B2118'
const cream  = '#F5F0E8'
const serif  = '"Playfair Display", serif'
const script = '"Dancing Script", cursive'
const sans   = 'Lato, sans-serif'
const eyebrow = { fontFamily: sans, fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: gold, marginBottom: '12px', textAlign: 'center' }
const hr     = { height: '1px', backgroundColor: '#D4C5A9', border: 'none', margin: '20px auto 28px', maxWidth: '400px' }
const btnOlive = { backgroundColor: '#6B6B40', color: 'white', padding: '12px 28px', fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', fontFamily: sans, border: 'none', cursor: 'pointer', display: 'inline-block' }

export default function ContactMe() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', location: '', vision: '', howFound: '',
  })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Message sent! I'll get back to you soon.")
  }

  const inputStyle = {
    width: '100%', border: '1px solid #D4C5A9', backgroundColor: '#FDFAF5',
    padding: '10px 12px', fontSize: '13px', fontFamily: sans, color: '#3D2B1F', outline: 'none',
  }
  const labelStyle = { display: 'block', fontSize: '12px', marginBottom: '6px', fontFamily: sans, color: '#3D2B1F' }

  return (
    <main className="m-page">

      {/* ── Centered intro ── */}
      <section className="m-section" style={{ backgroundColor: 'white', padding: '80px 40px', textAlign: 'center' }}>
        <p style={eyebrow}>SO YOU'VE DECIDED TO CELEBRATE, BUT</p>
        <h1 style={{ fontFamily: serif, fontStyle: 'italic', fontSize: '2.5rem', color: gold, lineHeight: 1.2, marginBottom: '16px' }}>
          What does your perfect wedding look like?
        </h1>
        <hr style={hr} />
        <div style={{ maxWidth: '600px', margin: '0 auto', marginBottom: '16px' }}>
          <p style={{ fontFamily: sans, fontSize: '13px', lineHeight: 1.85, color: '#5A4035', marginBottom: '16px' }}>
            I know that planning your wedding can feel overwhelming — there are so many choices to make, and you want everything to feel exactly right.<br />
            You deserve a wedding album that reflects who you truly are — so where do you even start?
          </p>
          <p style={{ fontFamily: sans, fontSize: '13px', lineHeight: 1.85, color: '#5A4035', marginBottom: '32px' }}>
            I'm here to help every step of the way — from scouting the perfect locations across Dhaka and Bangladesh, drafting a custom timeline, recommending trusted vendors, to sending you my personal planning guide. I would love to help you however I can.
          </p>
        </div>
        <a href="#contact-form">
          <button style={btnOlive}>GET IN TOUCH</button>
        </a>
      </section>

      {/* ── From the gallery ── */}
      <section className="m-section" style={{ backgroundColor: cream, padding: '80px 40px' }}>
        <div style={{ maxWidth: '880px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '12px' }}>
            <p className="m-feature-title" style={{ fontFamily: script, fontSize: '2.2rem', color: dark }}>from the gallery</p>
            <Link to="/about" style={{ fontFamily: sans, fontSize: '10px', letterSpacing: '0.15em', color: dark, textDecoration: 'none', textTransform: 'uppercase' }}>VIEW ALL WORK</Link>
          </div>
          <hr style={{ ...hr, margin: '0 0 24px', maxWidth: '100%' }} />
          {/* Featured card */}
          <div className="m-feature" style={{ display: 'flex', backgroundColor: '#EDEAD8', overflow: 'hidden' }}>
            <div className="m-feature-media m-media" style={{ flex: '0 0 44%', overflow: 'hidden', minHeight: '340px' }}>
              <img src="/54-Medium-1.jpg" alt="featured wedding" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }} />
            </div>
            <div className="m-feature-text" style={{ flex: 1, padding: '48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <p style={{ fontFamily: sans, fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: gold, marginBottom: '12px' }}>WEDDING</p>
              <h3 style={{ fontFamily: serif, fontStyle: 'italic', fontSize: '1.8rem', color: dark, lineHeight: 1.3, marginBottom: '20px' }}>
                A Romantic Garden Wedding in Gulshan, Dhaka
              </h3>
              <p style={{ fontFamily: sans, fontSize: '13px', lineHeight: 1.75, color: '#5A4035', marginBottom: '32px' }}>
                A soft morning light, a heartfelt ceremony surrounded by family, and two people completely in love. This intimate Dhaka wedding was everything — elegance, emotion, and moments that will last a lifetime.
              </p>
              <button style={btnOlive}>READ THE POST</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact Form ── */}
      <section id="contact-form" className="m-section" style={{ backgroundColor: 'white', padding: '80px 40px 80px' }}>
        <div style={{ maxWidth: '560px', margin: '0 auto' }}>
          {/* Header with Tanvir photo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px', justifyContent: 'center' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
              <img src="/Tanvir_Rahman.png" alt="Tanvir Rahman" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center' }} />
            </div>
            <div>
              <p style={{ fontFamily: sans, fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: gold, marginBottom: '4px' }}>READY TO START?</p>
              <p style={{ fontFamily: script, fontSize: '1.4rem', color: dark }}>Send me a message</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="m-form" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={labelStyle}>What's your name?*</label>
              <input type="text" name="name" placeholder="Mine is Tanvir!" value={form.name} onChange={handleChange} style={inputStyle} required />
            </div>
            <div>
              <label style={labelStyle}>Email so I can get back to you*</label>
              <input type="email" name="email" placeholder="your@email.com" value={form.email} onChange={handleChange} style={inputStyle} required />
            </div>
            <div>
              <label style={labelStyle}>Phone number*</label>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} style={inputStyle} required />
            </div>
            <div>
              <label style={labelStyle}>Preferred date (or month)</label>
              <input type="text" name="date" value={form.date} onChange={handleChange} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Location / Venue</label>
              <input type="text" name="location" placeholder="I'm based in Gulshan-2 but love travelling across Bangladesh!" value={form.location} onChange={handleChange} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Tell me about you & your vision!*</label>
              <textarea name="vision" rows={5} placeholder="Your partner's name, guest count, anything that helps me understand what you're looking for!" value={form.vision} onChange={handleChange} style={{ ...inputStyle, resize: 'vertical' }} required />
            </div>
            <div>
              <label style={labelStyle}>How'd you find me?</label>
              <input type="text" name="howFound" value={form.howFound} onChange={handleChange} style={inputStyle} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '8px' }}>
              <button type="submit" style={{ ...btnOlive, backgroundColor: gold, padding: '14px 56px' }}>SEND IT!</button>
            </div>
          </form>
        </div>
      </section>

    </main>
  )
}
