import { Link } from 'react-router-dom'

const photoGrid = [
  '/110-Medium.jpg',
  '/93-Medium-1.jpg',
  '/54-Medium.jpg',
  '/81-Medium-1.jpg',
]


const gold  = '#8B7A30'
const dark  = '#2B2118'
const serif = '"Playfair Display", serif'
const sans  = 'Lato, sans-serif'

export default function AboutMe() {
  return (
    <main className="m-page">
      {/* ── Hero: Hey I'm Tanvir ── */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-0 max-w-6xl mx-auto py-16 px-8 m-section">
        <div className="flex flex-col justify-center pr-0 md:pr-12">
          <h1 className="text-4xl md:text-5xl mb-2" style={{ fontFamily: serif, color: dark, fontWeight: 500 }}>
            HEY! I'M <span style={{ color: gold }}>TANVIR</span>
          </h1>
          <p className="text-2xl italic mb-6" style={{ fontFamily: serif, color: gold }}>
            &amp; capturing love stories is my calling
          </p>
          <p className="text-sm leading-relaxed mb-4" style={{ color: '#5A4035', fontFamily: sans }}>
            I'm a Dhaka-based wedding photographer known for capturing authentic emotions and timeless moments. With a storytelling approach, I focus on documenting real connections, candid smiles, and the small details that make each wedding unique.
          </p>
          <p className="text-sm leading-relaxed mb-4" style={{ color: '#5A4035', fontFamily: sans }}>
            Based in Gulshan, I work with couples across Bangladesh, blending modern aesthetics with cultural traditions to create elegant and memorable wedding albums.
          </p>
          <p className="text-sm leading-relaxed mb-4" style={{ color: '#5A4035', fontFamily: sans }}>
            My style combines natural light, cinematic framing, and genuine moments to turn special days into lasting visual stories — from intimate Nikah ceremonies to grand traditional weddings.
          </p>
          <p className="text-sm leading-relaxed" style={{ color: '#5A4035', fontFamily: sans }}>
            You can reach me at House 27, Road 54, Gulshan-2, Dhaka 1212 — or just drop me a message anytime!
          </p>
        </div>

        {/* Photo grid 2×2 */}
        <div className="grid grid-cols-2 gap-2 mt-8 md:mt-0 m-photo-grid">
          {photoGrid.map((src, i) => (
            <div key={i} className="overflow-hidden" style={{ aspectRatio: '1' }}>
              <img src={src} alt="wedding" className="w-full h-full object-cover" style={{ objectPosition: 'center center' }} />
            </div>
          ))}
        </div>
      </section>

      {/* ── Values Section ── */}
      <section className="py-16 px-8 grid grid-cols-1 md:grid-cols-3 gap-12 items-center max-w-5xl mx-auto m-section m-values">
        <div className="overflow-hidden">
          <img
            src="/Tanvir_Rahman.png"
            alt="lifestyle portrait"
            className="w-full h-80 object-cover object-top"
          />
        </div>

        <div className="m-values-card">
          <div className="border p-8" style={{ borderColor: gold }}>
            <p className="text-sm mb-4 leading-relaxed" style={{ color: '#5A4035', fontFamily: sans }}>
              This is a welcoming studio and a safe space for everyone
            </p>
            <div className="flex flex-col gap-3 mt-4">
              {[
                'LOVE IS LOVE',
                'ALL CULTURES CELEBRATED',
                'EVERY STORY MATTERS',
                'HUMAN RIGHTS ARE HUMAN RIGHTS',
              ].map((v) => (
                <p key={v} className="text-xs tracking-widest" style={{ color: dark, fontFamily: sans }}>{v}</p>
              ))}
            </div>
            <p className="text-sm mt-6 italic" style={{ color: '#5A4035', fontFamily: serif }}>
              If you believe the same, you're welcome here
            </p>
          </div>
        </div>

        <div className="overflow-hidden">
          <img
            src="/18-Medium.jpg"
            alt="couple"
            className="w-full h-80 object-cover object-top"
          />
        </div>
      </section>

      {/* ── Big Quote ── */}
      <section className="py-12 px-8 text-center max-w-4xl mx-auto m-section">
        <p className="text-lg md:text-2xl leading-relaxed italic" style={{ fontFamily: serif, color: gold }}>
          Your wedding day is one of the most important days of your life — I think it's pretty important to find a photographer you truly connect with.
        </p>
      </section>

      {/* ── Fun Facts ── */}
      <section className="py-16 px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto m-section m-facts">
        <div>
          <p className="text-sm leading-relaxed mb-3" style={{ color: '#5A4035', fontFamily: sans }}>
            50% obsessive storyteller and 50% chai enthusiast who will gladly spend an extra hour finding the perfect golden-hour light.
          </p>
          <p className="text-sm leading-relaxed mb-3" style={{ color: '#5A4035', fontFamily: sans }}>
            I believe the best wedding photos happen when couples forget the camera is even there.
          </p>
          <p className="text-sm leading-relaxed mb-3" style={{ color: '#5A4035', fontFamily: sans }}>
            You can find me scouting new locations around Dhaka most weekends — from Old Dhaka's historic streets to serene lakeside venues across Bangladesh.
          </p>
          <p className="text-sm leading-relaxed mb-3" style={{ color: '#5A4035', fontFamily: sans }}>
            I've photographed over 200+ weddings across Bangladesh, each one as unique and special as the couple themselves.
          </p>
          <p className="text-sm leading-relaxed" style={{ color: '#5A4035', fontFamily: sans }}>
            My hobbies include: exploring heritage architecture, collecting vintage cameras, and watching the sun set over the Buriganga river.
          </p>
        </div>
        <div className="overflow-hidden m-facts-photo">
          <img
            src="/81-Medium.jpg"
            alt="wedding ceremony"
            className="w-full h-80 object-cover object-top"
          />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 px-8 text-center m-section" style={{ backgroundColor: '#EDEAD8' }}>
        <h2 className="text-2xl md:text-3xl mb-8" style={{ fontFamily: serif, color: dark }}>
          Ready to start planning your perfect wedding?
        </h2>
        <div className="flex flex-col items-center gap-3">
          <Link to="/contact">
            <button className="px-16 py-3 text-xs tracking-widest uppercase text-white" style={{ backgroundColor: gold, fontFamily: sans, minWidth: '260px' }}>
              HELL YEAH — ENQUIRE NOW
            </button>
          </Link>
        </div>
      </section>
    </main>
  )
}
