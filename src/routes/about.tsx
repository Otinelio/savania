import { createFileRoute } from "@tanstack/react-router";
import { PageTransition } from "@/components/PageTransition";
import { Leaf, Award, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "À Propos — SAVANIA Lomé" },
      { name: "description", content: "L'histoire, les valeurs et l'équipe derrière SAVANIA Lomé." },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  { icon: Leaf, title: "Nature & Bien-être", desc: "Un écrin tropical où la nature inspire chaque détail." },
  { icon: Award, title: "Excellence", desc: "Une exigence absolue, du service à l'assiette." },
  { icon: Users, title: "Communauté", desc: "Un lieu de vie qui rassemble les amoureux du beau." },
];

const STATS = [
  { value: 276, label: "Publications" },
  { value: 1659, label: "Abonnés" },
  { value: 8000, label: "Clients satisfaits" },
  { value: 45, label: "Événements organisés" },
];

const TEAM = [
  { name: "Adjoa K.", role: "Chef Exécutif", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
  { name: "Kossi M.", role: "Chef Bar", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
  { name: "Léa T.", role: "Directrice Événements", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { name: "Yao A.", role: "Responsable Bien-être", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
];

function Counter({ to }: { to: number }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        const start = Date.now();
        const dur = 1500;
        const tick = () => {
          const p = Math.min((Date.now() - start) / dur, 1);
          setN(Math.floor(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        tick();
        obs.disconnect();
      }
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref}>{n.toLocaleString("fr-FR")}+</span>;
}

function AboutPage() {
  return (
    <PageTransition>
      <section className="relative h-[55vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=2000&q=80)" }} />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative text-center text-white pt-16">
          <div className="font-accent text-xs text-bronze mb-3">L'HISTOIRE</div>
          <h1 className="font-display text-6xl md:text-8xl">Notre Histoire</h1>
        </div>
      </section>

      <section className="py-24 px-6 bg-savania-bg linen-texture">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="font-display text-bronze text-9xl leading-none -mb-4 opacity-50">"</div>
            <p className="font-display text-3xl leading-snug mb-6">
              SAVANIA est né d'une vision : offrir à Lomé un lieu où l'élégance rencontre la nature, où chaque instant devient une évasion.
            </p>
            <p className="text-muted-soft leading-relaxed mb-4">
              Imaginé comme un complexe lifestyle premium, SAVANIA réunit sous un même toit la gastronomie, le bien-être, le divertissement et l'hospitalité. De la piscine au rooftop, du restaurant aux espaces lounge, chaque espace a été pensé pour vivre une expérience sensorielle complète.
            </p>
            <p className="text-muted-soft leading-relaxed">
              Notre engagement : des produits locaux soigneusement sélectionnés, une équipe passionnée, et un service à la hauteur des plus belles tables internationales.
            </p>
          </div>
          <div className="h-[600px] rounded-3xl overflow-hidden shadow-elegant">
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80" alt="" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-savania-dark text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="font-accent text-xs text-bronze mb-3">CE QUI NOUS GUIDE</div>
            <h2 className="font-display text-5xl">Nos Valeurs</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {VALUES.map((v) => (
              <div key={v.title} className="text-center p-8 rounded-3xl bg-white/5 border border-white/10">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[var(--primary)] flex items-center justify-center"><v.icon size={28} /></div>
                <h3 className="font-display text-2xl mb-3">{v.title}</h3>
                <p className="text-white/60 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-savania-bg">
        <div className="max-w-7xl mx-auto">
          <div className="font-accent text-xs text-bronze mb-3">L'ÉQUIPE</div>
          <h2 className="font-display text-5xl mb-12">Visages de SAVANIA</h2>
          <div className="flex gap-6 overflow-x-auto pb-4 -mx-6 px-6">
            {TEAM.map((t) => (
              <div key={t.name} className="flex-shrink-0 w-64 group">
                <div className="h-80 rounded-3xl overflow-hidden mb-4 shadow-card">
                  <img src={t.img} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="font-display text-2xl">{t.name}</h3>
                <p className="text-bronze text-sm tracking-wide">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-savania-dark text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="font-display text-5xl md:text-6xl text-bronze mb-2"><Counter to={s.value} /></div>
              <div className="text-white/60 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
