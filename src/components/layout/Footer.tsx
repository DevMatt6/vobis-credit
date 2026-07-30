import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Chi Siamo', href: '/chi-siamo' },
  { label: 'Il Management', href: '/management' },
  { label: 'Servizi', href: '/servizi' },
  { label: 'Le Nostre Sedi', href: '/sedi' },
  { label: 'Contatti', href: '/contatti' },
];

const serviziLinks = [
  'Analisi e selezione portafogli NPL e UTP',
  'Acquisto crediti secured e unsecured',
  'Due diligence economica e immobiliare',
  'Servicing e asset management',
  'Recupero stragiudiziale e giudiziale',
];

export function Footer() {
  return (
    <footer className="bg-[#0b1c45] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <img
                src="/logo-vobis.svg"
                alt="Vobis Credit S.r.l."
                className="h-9 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Competenza, esperienza e innovazione nella gestione dei crediti
              deteriorati (NPL) e UTP, al servizio di banche, intermediari
              finanziari, investitori e imprese.
            </p>
          </div>

          {/* Servizi */}
          <div>
            <h3 className="text-[#ddc98d] font-serif font-bold uppercase text-sm tracking-widest mb-4">I Nostri Servizi</h3>
            <ul className="flex flex-col gap-2">
              {serviziLinks.map((label) => (
                <li key={label}>
                  <Link
                    to="/servizi"
                    className="text-gray-300 text-sm hover:text-[#ddc98d] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#ddc98d] font-serif font-bold uppercase text-sm tracking-widest mb-4">Link Utili</h3>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-gray-300 text-sm hover:text-[#ddc98d] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contatti */}
          <div>
            <h3 className="text-[#ddc98d] font-serif font-bold uppercase text-sm tracking-widest mb-4">Contatti</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#ddc98d] mt-0.5 shrink-0" />
                <span className="text-gray-300 text-sm">Viale dell'Arte 19/a<br />00144 Roma</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#ddc98d] shrink-0" />
                <a href="tel:+393927722177" className="text-gray-300 text-sm hover:text-[#ddc98d] transition-colors">+39 392-7722177</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#ddc98d] shrink-0" />
                <a href="mailto:info@vobiscredit.it" className="text-gray-300 text-sm hover:text-[#ddc98d] transition-colors">info@vobiscredit.it</a>
              </li>
            </ul>
            <div className="mt-4 text-xs text-gray-500">
              P.IVA: 18541881001<br />
              REA RM1791277
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-400 text-xs">&copy; {new Date().getFullYear()} Vobis Credit S.r.l. — Tutti i diritti riservati</p>
          <p className="text-gray-500 text-xs">P.IVA 18541881001</p>
        </div>
      </div>
    </footer>
  );
}
