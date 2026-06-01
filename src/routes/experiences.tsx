import { createFileRoute, Link } from "@tanstack/react-router";
import { PageTransition } from "@/components/PageTransition";
import { Waves, Building2, Dumbbell, Gamepad2, Wine, Coffee, Check, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/experiences")({
  head: () => ({
    meta: [
      { title: "Nos Expériences — SAVANIA Lomé" },
      { name: "description", content: "Piscine, rooftop, gym, jeux, shisha, bubble tea — découvrez tous nos univers." },
    ],
  }),
  component: ExperiencesPage,
});

const sections = [
  {
    icon: Waves, title: "La Piscine",
    img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1400&q=80",
    desc: "Plongez dans nos eaux turquoises au cœur d'un écrin tropical. Transats, parasols, service au bord du bassin.",
    features: ["Service piscine continu", "Cabanes privées sur réservation", "Cocktails au bord du bassin"],
    hours: "Tous les jours 10h–22h",
    dark: false,
  },
  {
    icon: Building2, title: "Le Rooftop",
    img: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=1400&q=80",
    desc: "Vue panoramique sur Lomé. L'endroit idéal pour le coucher du soleil et les soirées DJ.",
    features: ["Vue 360° sur la ville", "DJ résident chaque weekend", "Carte cocktails signature"],
    hours: "À partir de 17h00",
    dark: true,
  },
  {
    icon: Dumbbell, title: "La Salle de Sport",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1400&q=80",
    desc: "Espace fitness moderne et lumineux. Équipement Technogym, espace cardio, zone musculation.",
    features: ["Coach disponibles sur RDV", "Vestiaires & douches", "Espace stretching"],
    hours: "6h00 – 22h00",
    dark: false,
    cta: true,
  },
  {
    icon: Gamepad2, title: "Les Jeux",
    img: "https://images.unsplash.com/photo-1606503153255-59d8b8b82176?w=1400&q=80",
    desc: "Billard américain, fléchettes électroniques, baby-foot et arcade rétro pour vos soirées entre amis.",
    features: ["Billard américain", "Fléchettes électroniques", "Baby-foot premium"],
    hours: "12h00 – 02h00",
    dark: true,
  },
  {
    icon: Wine, title: "Shisha Lounge",
    img: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=1400&q=80",
    desc: "Ambiance feutrée, lumière ambrée, sélection premium de saveurs.",
    features: ["Menthe", "Pomme", "Double Pomme", "Raisin", "Pastèque"],
    hours: "À partir de 18h00",
    dark: true,
  },
  {
    icon: Coffee, title: "Bubble Tea, Crémerie & Boulangerie",
    img: "https://images.unsplash.com/photo-1558857563-b371033873b8?w=1400&q=80",
    desc: "Pour la douceur. Bubble teas frais, glaces artisanales, viennoiseries maison.",
    features: ["Bubble Tea Taro, Fraise, Matcha", "Glaces artisanales", "Viennoiseries pur beurre"],
    hours: "10h00 – 22h00",
    dark: false,
  },
];

function ExperiencesPage() {
  const gymMsg = `Bonjour SAVANIA,\nJe souhaite obtenir des informations sur les abonnements à la salle de sport.\nNom : \nMerci`;
  return (
    <PageTransition>
      <section className="relative h-[70vh] grid grid-cols-2 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1400&q=80" className="w-full h-full object-cover" alt="" />
        <img src="https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=1400&q=80" className="w-full h-full object-cover" alt="" />
        <div className="absolute inset-0 bg-[var(--dark)]/70 flex items-center justify-center">
          <div className="text-center text-white px-6 pt-16">
            <div className="font-accent text-xs text-bronze mb-3">EXPÉRIENCES</div>
            <h1 className="font-display text-6xl md:text-8xl">Nos Univers</h1>
            <p className="text-white/70 mt-4 max-w-xl mx-auto">Un complexe pensé pour tous les moments de la journée.</p>
          </div>
        </div>
      </section>

      {sections.map((s, i) => (
        <section key={s.title} className={`py-24 px-6 ${s.dark ? "bg-savania-dark text-white" : "bg-savania-bg linen-texture"}`}>
          <div className={`max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <div className="rounded-3xl overflow-hidden shadow-elegant h-[500px]">
              <img src={s.img} alt={s.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
            </div>
            <div>
              <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-6 ${s.dark ? "bg-bronze text-[var(--dark)]" : "bg-[var(--primary)] text-white"}`}>
                <s.icon size={24} />
              </div>
              <h2 className="font-display text-5xl md:text-6xl mb-5">{s.title}</h2>
              <p className={`text-lg mb-6 leading-relaxed ${s.dark ? "text-white/70" : "text-muted-soft"}`}>{s.desc}</p>
              <ul className="space-y-2 mb-8">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <Check size={16} className="text-bronze flex-shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 items-center">
                <span className="px-4 py-2 rounded-full bronze-border text-bronze text-xs tracking-wide">{s.hours}</span>
                {s.cta && (
                  <a href={whatsappLink(gymMsg)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white text-sm">
                    <MessageCircle size={16} /> Demander un abonnement
                  </a>
                )}
                <Link to="/menu" className="text-bronze text-sm hover:underline">Voir au menu →</Link>
              </div>
            </div>
          </div>
        </section>
      ))}
    </PageTransition>
  );
}
