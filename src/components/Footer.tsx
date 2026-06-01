import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Music2, MapPin, Clock, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-savania-dark text-[var(--bg)] mt-20 bronze-hairline">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <div className="font-display text-3xl font-bold text-bronze mb-3">SAVANIA</div>
          <p className="text-white/70 text-sm leading-relaxed mb-6 font-light">
            L'évasion au cœur de Lomé. Restaurant, rooftop, piscine, gym, bar & événements premium.
          </p>
          <div className="flex gap-3">
            <a href="https://instagram.com/savaniaa.tg" target="_blank" rel="noreferrer" className="p-2 rounded-full bronze-border hover:bg-bronze hover:text-[var(--dark)] transition-colors"><Instagram size={18} /></a>
            <a href="#" className="p-2 rounded-full bronze-border hover:bg-bronze hover:text-[var(--dark)] transition-colors"><Facebook size={18} /></a>
            <a href="#" className="p-2 rounded-full bronze-border hover:bg-bronze hover:text-[var(--dark)] transition-colors"><Music2 size={18} /></a>
          </div>
        </div>

        <div>
          <div className="font-accent text-xs text-bronze mb-4">Navigation</div>
          <ul className="space-y-2 text-sm text-white/80">
            <li><Link to="/menu" className="hover:text-bronze">Menu</Link></li>
            <li><Link to="/experiences" className="hover:text-bronze">Expériences</Link></li>
            <li><Link to="/events" className="hover:text-bronze">Événements</Link></li>
            <li><Link to="/gallery" className="hover:text-bronze">Galerie</Link></li>
            <li><Link to="/about" className="hover:text-bronze">À Propos</Link></li>
            <li><Link to="/reserve" className="hover:text-bronze">Réservation</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-accent text-xs text-bronze mb-4">Contact</div>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 text-bronze flex-shrink-0" /> Lomé, Togo</li>
            <li className="flex items-start gap-2"><Clock size={16} className="mt-0.5 text-bronze flex-shrink-0" />
              <span>Lun–Jeu 12h–00h<br />Ven–Dim 10h–03h</span>
            </li>
            <li className="flex items-start gap-2"><Phone size={16} className="mt-0.5 text-bronze flex-shrink-0" /> +228 XX XX XX XX</li>
          </ul>
        </div>
      </div>
      <div className="bronze-hairline">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between text-xs text-white/50">
          <span>© {new Date().getFullYear()} SAVANIA. Tous droits réservés.</span>
          <span>Powered by SAVANIA</span>
        </div>
      </div>
    </footer>
  );
}
