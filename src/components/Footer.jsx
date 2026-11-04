import { Link } from 'react-router-dom'

const instaPhotos = [
  '/81-Medium.jpg',
  '/61-Medium.jpg',
  '/54-Medium-1.jpg',
  '/47-Medium-1.jpg',
  '/21-Medium.jpg',
  '/19-scaled.jpg',
  '/18-Medium.jpg',
]

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#F5F0E8' }}>
      {/* Instagram Grid */}
      <div>
        <p className="text-center py-6 text-4xl m-footer-handle" style={{ fontFamily: '"Dancing Script", cursive', color: '#8B7A30' }}>
          @tanvirrahmanphoto
        </p>
        <div className="grid grid-cols-7 m-hide">
          {instaPhotos.map((src, i) => (
            <div key={i} className="aspect-square overflow-hidden">
              <img src={src} alt="gallery" className="w-full h-full object-cover hover:opacity-90 transition-opacity cursor-pointer" style={{ objectPosition: 'center top' }} />
            </div>
          ))}
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="py-10 px-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-start border-t m-footer-bottom" style={{ borderColor: '#D4C5A9' }}>
        {/* Left - Nav Links */}
        <div className="flex flex-col gap-3 m-footer-links">
          {[
            { label: 'HOME', path: '/' },
            { label: 'ABOUT ME', path: '/about' },
            { label: 'CONTACT ME', path: '/contact' },
          ].map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-xs tracking-widest"
              style={{ fontFamily: 'Lato, sans-serif', color: '#3D2B1F' }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Center - Info */}
        <div className="flex flex-col gap-2 text-center m-footer-info">
          <p className="text-xs tracking-widest uppercase m-hide" style={{ color: '#3D2B1F', fontFamily: 'Lato, sans-serif' }}>
            ALL LOVE STORIES DESERVE TO BE TOLD
          </p>
          <p className="text-xs mt-2" style={{ color: '#3D2B1F' }}>tanvir@tanvirrahmanphoto.com</p>
          <p className="text-xs mt-1" style={{ color: '#3D2B1F' }}>+880 1700000000</p>
          <p className="text-xs uppercase tracking-wide m-hide" style={{ color: '#3D2B1F' }}>
            HOUSE 27, ROAD 54, GULSHAN-2, DHAKA 1212
          </p>
          <p className="text-xs uppercase tracking-wide m-hide" style={{ color: '#3D2B1F' }}>
            WEDDING &amp; LIFESTYLE PHOTOGRAPHER
          </p>
          <div className="flex justify-center gap-4 mt-3">
            {['FB', 'IG', 'YT'].map((s, i) => (
              <span key={i} className="text-xs cursor-pointer" style={{ color: '#3D2B1F', fontFamily: 'Lato, sans-serif', letterSpacing: '0.05em' }}>{s}</span>
            ))}
          </div>
        </div>

        {/* Right - Badge */}
        <div className="flex justify-center md:justify-end m-hide">
          <div className="w-24 h-24 rounded-full border-2 flex items-center justify-center text-center p-2" style={{ borderColor: '#8B7A30' }}>
            <div>
              <p style={{ fontFamily: '"Dancing Script", cursive', color: '#8B7A30', fontSize: '9px', letterSpacing: '1px', lineHeight: 1.4 }}>
                TANVIR RAHMAN
              </p>
              <p style={{ color: '#8B7A30', fontSize: '7px', letterSpacing: '2px', marginTop: '2px' }}>EST. 2018</p>
              <p style={{ color: '#8B7A30', fontSize: '7px', letterSpacing: '1.5px', textTransform: 'uppercase', marginTop: '2px' }}>PHOTOGRAPHY</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
