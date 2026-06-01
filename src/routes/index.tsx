import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MapPin, ChevronDown, Utensils, Wine, Waves, Dumbbell, Building2, Gamepad2, Clock } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { MENU_ITEMS } from "@/data/menuItems";
import { EVENTS } from "@/data/events";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SAVANIA Lomé — Restaurant, Rooftop, Piscine & Loisirs Premium" },
      { name: "description", content: "L'évasion au cœur de Lomé. Restaurant, rooftop, piscine, gym, bar & événements premium." },
    ],
  }),
  component: HomePage,
});

const highlights = [
  { icon: Utensils, label: "Restaurant" },
  { icon: Wine, label: "Bar & Shisha" },
  { icon: Waves, label: "Piscine" },
  { icon: Dumbbell, label: "Gym" },
  { icon: Building2, label: "Rooftop" },
  { icon: Gamepad2, label: "Jeux" },
];

const experiences = [
  { title: "La Piscine", img: "https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=1200&q=80", icon: Waves, desc: "Eaux turquoises sous le soleil de Lomé." },
  { title: "Le Rooftop", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80", icon: Building2, desc: "Vue panoramique au coucher du soleil." },
  { title: "Le Gym", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80", icon: Dumbbell, desc: "Espace fitness équipé et lumineux." },
  { title: "Lounge Shisha", img: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=1200&q=80", icon: Wine, desc: "Ambiance feutrée et saveurs choisies." },
  { title: "Jeux & Détente", img: "https://images.unsplash.com/photo-1606503153255-59d8b8b82176?w=1200&q=80", icon: Gamepad2, desc: "Billard, fléchettes et arcade." },
  { title: "Bubble Tea & Crémerie", img: "https://images.unsplash.com/photo-1558857563-b371033873b8?w=1200&q=80", icon: Utensils, desc: "Douceurs sucrées du Japon au Togo." },
];

function HomePage() {
  const popular = MENU_ITEMS.filter(i => i.badges?.includes("Signature")).slice(0, 6);

  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=2000&q=85)" }}
        />
        <div className="absolute inset-0 hero-gradient" />
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}
          className="relative z-10 text-center px-6 max-w-5xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bronze-border text-bronze text-xs tracking-widest mb-8">
            <MapPin size={14} /> LOMÉ · TOGO
          </div>
          <h1 className="font-display font-light text-white text-6xl md:text-8xl leading-[0.95] mb-6">
            L'Évasion au cœur<br /><em className="text-bronze not-italic font-normal">de Lomé</em>
          </h1>
          <p className="text-white/80 text-base md:text-xl font-light tracking-wide mb-10 max-w-2xl mx-auto">
            Restaurant · Rooftop · Piscine · Gym · Bar · Événements
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/menu" className="px-8 py-3.5 rounded-full bg-[var(--primary)] text-white tracking-wide hover:bg-[var(--primary-light)] transition-all">Voir le Menu</Link>
            <Link to="/reserve" className="px-8 py-3.5 rounded-full border border-white text-white hover:bg-white hover:text-[var(--dark)] transition-all">Réserver une table</Link>
          </div>
        </motion.div>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-8 z-10 text-white/60">
          <ChevronDown size={28} />
        </motion.div>
      </section>

      {/* HIGHLIGHTS BAR */}
      <section className="bg-savania-dark text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-3 md:grid-cols-6">
          {highlights.map((h, i) => (
            <motion.div
              key={h.label}
              whileHover={{ scale: 1.05 }}
              className={`flex flex-col items-center gap-2 py-8 px-2 ${i < highlights.length - 1 ? "md:border-r border-white/10" : ""}`}
            >
              <h.icon size={26} className="text-bronze" />
              <span className="text-xs tracking-widest uppercase">{h.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MENU PREVIEW */}
      <section className="py-24 px-6 linen-texture">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <div className="font-accent text-xs text-bronze mb-3">CE SOIR AU MENU</div>
              <h2 className="font-display text-5xl md:text-6xl">Notre Gastronomie</h2>
            </div>
            <Link to="/menu" className="text-bronze hover:underline">Voir tout le menu →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popular.map((item) => <ProductCard key={item.id} item={item} />)}
          </div>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section className="py-24 px-6 bg-savania-bg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="font-accent text-xs text-bronze mb-3">NOS UNIVERS</div>
            <h2 className="font-display text-5xl md:text-6xl">Plus qu'un restaurant</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {experiences.map((e) => (
              <motion.div
                key={e.title}
                whileHover={{ y: -8 }}
                className="group relative rounded-3xl overflow-hidden h-80 shadow-card"
              >
                <img src={e.img} alt={e.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--dark)]/95 via-[var(--dark)]/30 to-transparent" />
                <div className="absolute top-5 left-5 w-12 h-12 rounded-full bg-bronze/90 flex items-center justify-center text-[var(--dark)]">
                  <e.icon size={20} />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="font-display text-2xl mb-1">{e.title}</h3>
                  <p className="text-sm text-white/70">{e.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/experiences" className="inline-flex px-7 py-3 rounded-full bronze-border text-bronze hover:bg-bronze hover:text-[var(--dark)] transition-all">Découvrir nos univers</Link>
          </div>
        </div>
      </section>

      {/* EVENTS PREVIEW */}
      <section className="py-24 px-6 bg-savania-dark text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <div className="font-accent text-xs text-bronze mb-3">À VENIR</div>
              <h2 className="font-display text-5xl text-white">Prochains Événements</h2>
            </div>
            <Link to="/events" className="text-bronze hover:underline">Tout voir →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EVENTS.map((ev) => (
              <div key={ev.id} className="rounded-3xl overflow-hidden bg-white/5 backdrop-blur border border-white/10">
                <div className="relative h-56">
                  <img src={ev.image} alt={ev.name} className="w-full h-full object-cover" loading="lazy" />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-bronze text-[var(--dark)] text-xs font-medium">
                    {new Date(ev.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "short" })}
                  </span>
                </div>
                <div className="p-6">
                  <div className="text-bronze text-xs tracking-wider mb-2">{ev.type}</div>
                  <h3 className="font-display text-2xl mb-2">{ev.name}</h3>
                  <p className="text-white/60 text-sm mb-4">{ev.description}</p>
                  <Link to="/events" className="text-bronze text-sm hover:underline">En savoir plus →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESERVATION BANNER */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=2000&q=80)" }} />
        <div className="absolute inset-0 bg-[var(--dark)]/80 backdrop-blur-sm" />
        <div className="relative max-w-3xl mx-auto text-center text-white">
          <h2 className="font-display text-5xl md:text-7xl mb-6">Réservez votre soirée</h2>
          <p className="text-white/70 mb-10 text-lg font-light">Une table sous les étoiles vous attend.</p>
          <Link to="/reserve" className="inline-block px-10 py-4 rounded-full bg-bronze text-[var(--dark)] font-medium tracking-wide hover:scale-105 transition-transform">
            Réserver maintenant
          </Link>
        </div>
      </section>

      {/* HOURS STRIP */}
      <section className="bg-surface py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2 text-bronze"><Clock size={16} /><span className="font-accent text-xs">HORAIRES</span></div>
          <div className="flex gap-8 text-savania">
            <span><strong>Lun–Jeu</strong> · 12h00 – 00h00</span>
            <span className="hidden md:inline text-bronze">/</span>
            <span><strong>Ven–Dim</strong> · 10h00 – 03h00</span>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
