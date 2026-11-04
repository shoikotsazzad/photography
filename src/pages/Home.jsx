import { Link } from 'react-router-dom'

/* ─── Local photos from /public ─────────────────────────────────── */
const heroLeft1            = '/54-Medium.jpg'       // flower backdrop couple
const heroRight            = '/91-2-Medium.jpg'     // Ahsan Manzil arch couple
const adventurePhoto       = '/banner new.jpeg'     // banner new photo
const photographerPortrait = '/Tanvir_Rahman.png'   // Tanvir Rahman portrait
const sidePhoto            = '/81-Medium-1.jpg'     // garden couple
const galleryPhotos        = [
  '/46-Medium.jpg',    // brick wall couple
  '/54-Medium-1.jpg',  // twirling bride
  '/21-Medium.jpg',    // night proposal
  '/104-Medium-1.jpg', // garden couple
  '/18-Medium.jpg',    // night bokeh couple
]
const everyoneSaysLeft     = '/93-Medium-1.jpg'     // water bridge couple
const everyoneSaysRight    = '/81-Medium.jpg'       // Haldi ceremony
const elopingPhoto         = '/46-Medium.jpg'       // brick wall couple
const blogPhoto            = '/54-Medium-1.jpg'     // twirling bride

/* ─── Shared style tokens ────────────────────────────────────────── */
const gold   = '#8B7A30'
const dark   = '#2B2118'
const cream  = '#F5F0E8'
const serif  = '"Playfair Display", serif'
const script = '"Dancing Script", cursive'
const sans   = 'Lato, sans-serif'
const eyebrow = { fontFamily: sans, fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: gold, marginBottom: '12px' }
const hr     = { height: '1px', backgroundColor: '#D4C5A9', border: 'none', margin: '20px 0 24px' }
const btnGold  = { backgroundColor: gold, color: 'white', padding: '12px 26px', fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', fontFamily: sans, border: 'none', cursor: 'pointer', display: 'inline-block' }
const btnOlive = { ...btnGold, backgroundColor: '#6B6B40' }

export default function Home() {
  return (
    <main className="m-page">
      {/* ═══════════════════════════════════════════
          HERO — photo grid + overlapping text card
      ═══════════════════════════════════════════ */}
      <section className="m-hero" style={{ display: 'flex', backgroundColor: cream, overflow: 'hidden', alignItems: 'stretch', height: '630px' }}>
        {/* Left 62% */}
        <div className="m-hero-left" style={{ flex: '0 0 62%', display: 'flex', flexDirection: 'column' }}>
          {/* Photo row */}
          <div className="m-hide" style={{ display: 'flex', height: '310px' }}>
            {/* Narrow col: single photo */}
            <div style={{ flex: '0 0 27%', overflow: 'hidden' }}>
              <img src={heroLeft1} alt="bride" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%', display: 'block' }} />
            </div>
            {/* Mid-left — banner */}
            <div style={{ flex: '0 0 36.5%', overflow: 'hidden' }}>
              <img src="/banner.jpg" alt="couple" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }} />
            </div>
            {/* Mid-right — banner2 */}
            <div style={{ flex: '0 0 36.5%', overflow: 'hidden' }}>
              <img src="/banner2.jpg" alt="couple" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }} />
            </div>
          </div>
          {/* White text card — starts at col-2 position (27% in) */}
          <div className="m-hero-card" style={{ backgroundColor: 'white', padding: '28px 48px 28px', marginLeft: '27%', flex: 1 }}>
            <p style={eyebrow}>DHAKA WEDDING PHOTOGRAPHER</p>
            <h1 style={{ fontFamily: serif, fontSize: '2rem', lineHeight: 1.22, color: dark, marginBottom: '16px', maxWidth: '480px' }}>
              Documenting intimate weddings in Dhaka&nbsp;- thoughtfully, artfully, and with zero pressure.
            </h1>
            <hr style={{ ...hr, maxWidth: '420px', margin: '16px 0 20px' }} />
            <Link to="/contact">
              <button style={btnGold}>CONTACT ME</button>
            </Link>
          </div>
        </div>
        {/* Right large portrait — full section height */}
        <div className="m-hero-right" style={{ flex: '0 0 38%', overflow: 'hidden' }}>
          <img src={heroRight} alt="couple" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }} />
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SKIP THE STIFF TRADITIONS
      ═══════════════════════════════════════════ */}
      <section className="m-skip" style={{ display: 'flex', backgroundColor: 'white', height: '420px' }}>
        <div className="m-skip-media m-media" style={{ flex: '0 0 46%', overflow: 'hidden', height: '100%' }}>
          <img src={adventurePhoto} alt="couple" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }} />
        </div>
        <div className="m-skip-text" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '40px 52px' }}>
          <p style={eyebrow}>GULSHAN, BANANI, DHANMONDI, UTTARA, AND ACROSS BANGLADESH</p>
          <h2 style={{ fontFamily: serif, fontSize: '2rem', fontStyle: 'italic', color: gold, lineHeight: 1.25, marginBottom: '16px' }}>
            Skip the stiff traditions&nbsp;- let's make this an adventure
          </h2>
          <p style={{ fontFamily: sans, fontSize: '13px', lineHeight: 1.8, color: '#5A4035', marginBottom: '16px' }}>
            For couples who want something intentional, stunning, and a little untraditional&nbsp;- combining <em>playful, natural posing</em> with a creative eye to turn your special day into breathtaking art.
          </p>
          <p style={{ fontFamily: sans, fontSize: '13px', lineHeight: 1.8, color: '#5A4035', marginBottom: '36px' }}>
            No limits or boundaries to your personalized wedding day&nbsp;- <em>the kind that feels like an experience, not just an event</em>&nbsp;- so you can celebrate in a way that's wildly true to you.
          </p>
          <Link to="/contact">
            <button style={{ ...btnOlive, marginBottom: 0 }}>REACH OUT TO SCHEDULE A FREE CONSULTATION CALL</button>
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          GOLD TAGLINE BANNER
      ═══════════════════════════════════════════ */}
      <section className="m-banner" style={{ backgroundColor: '#8B7A30', padding: '64px 40px', textAlign: 'center' }}>
        <p style={{ fontFamily: serif, fontSize: '1.8rem', color: 'white', lineHeight: 1.5, maxWidth: '860px', margin: '0 auto' }}>
          Think gorgeous details, big feelings, Dhaka skylines, and photos that make you say,{' '}
          <span style={{ fontFamily: script, fontStyle: 'italic', fontSize: '2.1rem' }}>"holy shit&nbsp;- that's us."</span>
        </p>
      </section>

      {/* ═══════════════════════════════════════════
          ABOUT — HEY I'M TANVIR
      ═══════════════════════════════════════════ */}
      <section className="m-about" style={{ backgroundColor: cream, padding: '80px 40px', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        {/* Circular portrait */}
        <div className="m-about-portrait-col" style={{ flex: '0 0 38%', display: 'flex', justifyContent: 'center', paddingRight: '24px' }}>
          <div className="m-about-portrait" style={{ width: '360px', height: '360px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
            <img src={photographerPortrait} alt="photographer" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center' }} />
          </div>
        </div>
        {/* Text */}
        <div className="m-about-text" style={{ flex: 1, padding: '0 32px' }}>
          <p style={eyebrow}>STORYTELLER, ADVENTURER, AND PHOTOGRAPHER</p>
          <h2 style={{ fontFamily: serif, fontStyle: 'italic', fontSize: '2.4rem', color: dark, lineHeight: 1.2, marginBottom: '4px' }}>
            Hey! I'm Tanvir Rahman
          </h2>
          <hr style={hr} />
          <p style={{ fontFamily: sans, fontSize: '13px', lineHeight: 1.75, color: '#5A4035', marginBottom: '16px' }}>
            I'm a Dhaka-based wedding photographer known for capturing authentic emotions and timeless moments. With a storytelling approach, I focus on documenting real connections, candid smiles, and the small details that make each wedding unique.
          </p>
          <p style={{ fontFamily: sans, fontSize: '13px', lineHeight: 1.75, color: '#5A4035', marginBottom: '32px' }}>
            Based in Gulshan, I work with couples across Bangladesh, blending modern aesthetics with cultural traditions to create elegant and memorable wedding albums. My style combines natural light, cinematic framing, and genuine moments to turn special days into lasting visual stories.
          </p>
          <Link to="/about">
            <button style={btnGold}>GET TO KNOW ME BETTER</button>
          </Link>
        </div>
        {/* Side photo */}
        <div className="m-hide" style={{ flex: '0 0 22%', overflow: 'hidden', height: '360px' }}>
          <img src={sidePhoto} alt="wedding" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }} />
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          TESTIMONIAL CARD
      ═══════════════════════════════════════════ */}
      <section className="m-testimonial" style={{ backgroundColor: cream, padding: '20px 40px 80px', display: 'flex', justifyContent: 'center' }}>
        <div className="m-testimonial-card" style={{ backgroundColor: 'white', padding: '56px 64px', maxWidth: '700px', width: '100%', textAlign: 'center' }}>
          <p style={{ ...eyebrow, textAlign: 'center', marginBottom: '28px' }}>TESTIMONIAL</p>
          <blockquote style={{ fontFamily: serif, fontSize: '1.25rem', lineHeight: 1.7, color: dark }}>
            "Tanvir made sure <em>we felt completely at ease</em>&nbsp;- nothing was forced, we had so much fun and the results were beyond amazing! I had never actually enjoyed being photographed until Tanvir worked his magic."
          </blockquote>
          <p style={{ fontFamily: sans, fontSize: '11px', color: gold, marginTop: '20px', letterSpacing: '0.05em' }}>– Riya &amp; Arif</p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          GALLERY ROW — 5 equal-width photos
      ═══════════════════════════════════════════ */}
      <section className="m-rail" style={{ display: 'flex' }}>
        {galleryPhotos.map((src, i) => (
          <div key={i} className="m-rail-item" style={{ flex: 1, overflow: 'hidden', aspectRatio: '3 / 4' }}>
            <img src={src} alt="gallery" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }} />
          </div>
        ))}
      </section>

      {/* ═══════════════════════════════════════════
          WHAT'S THE SITCH
      ═══════════════════════════════════════════ */}
      <section className="m-section" style={{ backgroundColor: cream, padding: '80px 40px', textAlign: 'center' }}>
        <p style={{ ...eyebrow, textAlign: 'center' }}>WHAT'S THE VIBE?</p>
        <h2 style={{ fontFamily: serif, fontSize: '2.2rem', color: dark, lineHeight: 1.3, maxWidth: '640px', margin: '0 auto 16px' }}>
          If you could do anything on your wedding day,<br />what would you do?
        </h2>
        <hr style={{ ...hr, maxWidth: '400px', margin: '20px auto 32px' }} />
        <div className="m-vibe-list" style={{ fontFamily: sans, fontSize: '13px', color: '#5A4035', lineHeight: 2.2, marginBottom: '40px' }}>
          <p>Have a once-in-a-lifetime portrait session in Old Dhaka's streets?</p>
          <p>Exchange vows beside a serene lake surrounded by loved ones?</p>
          <p>Capture every candid laugh and happy tear?</p>
          <p>Wake up to a morning filled with joy and end the night dancing?</p>
        </div>
        <Link to="/contact">
          <button style={btnOlive}>LET'S DREAM UP THE BEST DAY EVER</button>
        </Link>
      </section>

      {/* ═══════════════════════════════════════════
          EVERYONE SAYS THAT — overlapping card layout
      ═══════════════════════════════════════════ */}
      <section className="m-section" style={{ backgroundColor: cream, padding: '60px 40px 60px' }}>
        <div className="m-everyone" style={{ display: 'flex', maxWidth: '960px', margin: '0 auto', alignItems: 'center' }}>
          {/* Left photo */}
          <div className="m-ev-left" style={{ flexShrink: 0, width: '38%', height: '420px', overflow: 'hidden', marginTop: '40px' }}>
            <img src={everyoneSaysLeft} alt="couple" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
          {/* White card */}
          <div className="m-ev-card" style={{ flexShrink: 0, width: '50%', backgroundColor: 'white', padding: '40px 44px', zIndex: 10, position: 'relative', marginLeft: '-6%', marginRight: '-6%' }}>
            <p style={eyebrow}>NOT COMFORTABLE IN FRONT OF A CAMERA?</p>
            <h2 style={{ fontFamily: serif, fontStyle: 'italic', fontSize: '2rem', color: dark, marginBottom: '20px', lineHeight: 1.2 }}>
              Everyone says that.
            </h2>
            <p style={{ fontFamily: sans, fontSize: '13px', lineHeight: 1.75, color: '#5A4035', marginBottom: '12px' }}>
              Seriously every single couple! Every couple you're seeing on my page has told me the same thing. "We're so awkward!" "We hate being photographed!" "We never look good in pictures!"
            </p>
            <p style={{ fontFamily: sans, fontSize: '13px', lineHeight: 1.75, color: '#5A4035', marginBottom: '24px' }}>
              No worries&nbsp;- I've got you. I guide you through every pose naturally, keep the atmosphere light and fun, and curate only the very best frames so you get a stunning final gallery.
            </p>
            <hr style={hr} />
            <Link to="/contact">
              <button style={btnGold}>I'M READY TO GET IN TOUCH!</button>
            </Link>
          </div>
          {/* Right photo */}
          <div className="m-ev-right" style={{ flexShrink: 0, width: '38%', height: '440px', overflow: 'hidden' }}>
            <img src={everyoneSaysRight} alt="couple" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          OLIVE QUOTE BANNER
      ═══════════════════════════════════════════ */}
      <section className="m-banner" style={{ backgroundColor: '#8B7A30', padding: '72px 40px', textAlign: 'center' }}>
        <p style={{ fontFamily: serif, fontSize: '1.75rem', color: 'white', lineHeight: 1.6, maxWidth: '780px', margin: '0 auto' }}>
          My encouraging approach when guiding you through your photos helps you feel confident&nbsp;+&nbsp;cared&nbsp;for so that your memories are preserved without stress
        </p>
      </section>

      {/* ═══════════════════════════════════════════
          YOUR WEDDING VISION
      ═══════════════════════════════════════════ */}
      <section className="m-section" style={{ backgroundColor: 'white', padding: '80px 40px', textAlign: 'center' }}>
        <p style={{ ...eyebrow, textAlign: 'center' }}>SO YOU'VE DECIDED TO CELEBRATE, BUT</p>
        <h2 style={{ fontFamily: serif, fontStyle: 'italic', fontSize: '2.5rem', color: gold, lineHeight: 1.2, marginBottom: '16px' }}>
          What does your perfect wedding look like?
        </h2>
        <hr style={{ ...hr, maxWidth: '400px', margin: '16px auto 32px' }} />
        <div style={{ maxWidth: '600px', margin: '0 auto', marginBottom: '16px' }}>
          <p style={{ fontFamily: sans, fontSize: '13px', lineHeight: 1.85, color: '#5A4035', marginBottom: '16px' }}>
            I know that planning your wedding can feel overwhelming&nbsp;- there are so many choices to make, and you want everything to feel exactly right.<br />
            You deserve a wedding album that reflects who you truly are&nbsp;- so where do you even start?
          </p>
          <p style={{ fontFamily: sans, fontSize: '13px', lineHeight: 1.85, color: '#5A4035', marginBottom: '32px' }}>
            I'm here to help every step of the way&nbsp;- from scouting the perfect locations across Dhaka and Bangladesh, drafting a custom timeline, recommending trusted vendors, to sending you my personal planning guide&nbsp;- I would love to help you however I can.
          </p>
        </div>
        <Link to="/contact">
          <button style={btnOlive}>LET'S PLAN TOGETHER</button>
        </Link>
        <div className="m-vision-photo" style={{ maxWidth: '600px', margin: '48px auto 0', overflow: 'hidden' }}>
          <img src={elopingPhoto} alt="couple" style={{ width: '100%', height: '320px', objectFit: 'cover', display: 'block' }} />
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FROM THE BLOG
      ═══════════════════════════════════════════ */}
      <section className="m-section" style={{ backgroundColor: cream, padding: '80px 40px' }}>
        <div style={{ maxWidth: '880px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '12px' }}>
            <p className="m-feature-title" style={{ fontFamily: script, fontSize: '2.2rem', color: dark }}>from the gallery</p>
            <Link to="/about" style={{ fontFamily: sans, fontSize: '10px', letterSpacing: '0.15em', color: dark, textDecoration: 'none', textTransform: 'uppercase' }}>VIEW ALL WORK</Link>
          </div>
          <hr style={hr} />
          {/* Featured card */}
          <div className="m-feature" style={{ display: 'flex', backgroundColor: '#EDEAD8', overflow: 'hidden' }}>
            <div className="m-feature-media m-media" style={{ flex: '0 0 44%', overflow: 'hidden', minHeight: '340px' }}>
              <img src={blogPhoto} alt="featured" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
            <div className="m-feature-text" style={{ flex: 1, padding: '48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <p style={eyebrow}>WEDDING</p>
              <h3 style={{ fontFamily: serif, fontStyle: 'italic', fontSize: '1.8rem', color: dark, lineHeight: 1.3, marginBottom: '20px' }}>
                A Romantic Garden Wedding in Gulshan, Dhaka
              </h3>
              <p style={{ fontFamily: sans, fontSize: '13px', lineHeight: 1.75, color: '#5A4035', marginBottom: '32px' }}>
                A soft morning light, a heartfelt ceremony surrounded by family, and two people completely in love. This intimate Dhaka wedding was everything&nbsp;- elegance, emotion, and moments that will last a lifetime.
              </p>
              <Link to="/contact">
                <button style={btnOlive}>GET IN TOUCH</button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          BOTTOM TESTIMONIAL QUOTE
      ═══════════════════════════════════════════ */}
      <section className="m-section" style={{ backgroundColor: cream, padding: '60px 80px 72px', textAlign: 'center' }}>
        <blockquote style={{ fontFamily: sans, fontSize: '13px', lineHeight: 1.85, color: dark, maxWidth: '680px', margin: '0 auto' }}>
          "Tanvir is absolutely amazing to work with! He is thoughtful, open, and receptive to all our ideas. We felt so comfortable during our wedding shoot. He has an incredible eye for capturing genuine emotions, and our photos came out absolutely STUNNING! We have never had professional photos taken before, and we were nervous&nbsp;- but it immediately felt like we were working with an old friend."
        </blockquote>
      </section>

      {/* ═══════════════════════════════════════════
          FINAL CTA
      ═══════════════════════════════════════════ */}
      <section className="m-section" style={{ backgroundColor: '#3D3824', padding: '52px 40px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        <p style={{ fontFamily: sans, fontSize: '13px', letterSpacing: '0.08em', color: 'white' }}>
          Ready to cross something off your wedding checklist?
        </p>
        <Link to="/contact">
          <button style={{ ...btnGold, backgroundColor: '#8B7A30', padding: '14px 48px' }}>HELL YEAH – ENQUIRE NOW</button>
        </Link>
      </section>
    </main>
  )
}
