import { createFileRoute } from "@tanstack/react-router";
import { PageTransition } from "@/components/PageTransition";
import { EVENTS } from "@/data/events";
import { formatPrice, whatsappLink } from "@/lib/whatsapp";
import { Calendar, Clock, MessageCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Événements — SAVANIA Lomé" },
      { name: "description", content: "Soirées, concerts, brunchs et événements signature à SAVANIA Lomé." },
    ],
  }),
  component: EventsPage,
});

const pastEvents = [
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80",
  "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=600&q=80",
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&q=80",
  "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80",
  "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&q=80",
  "https://images.unsplash.com/photo-1525253013412-55c1a69a5738?w=600&q=80",
];

function EventsPage() {
  const [email, setEmail] = useState("");
  const subscribe = () => {
    if (!email) return;
    const list: string[] = JSON.parse(localStorage.getItem("savania_newsletter") || "[]");
    list.push(email);
    localStorage.setItem("savania_newsletter", JSON.stringify(list));
    toast.success("Merci, vous êtes inscrit !");
    setEmail("");
  };

  return (
    <PageTransition>
      <section className="relative h-[55vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1571266028243-d220c6a9b9c4?w=2000&q=80)" }} />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative text-center text-white px-6 pt-16">
          <div className="font-accent text-xs text-bronze mb-3">L'AGENDA</div>
          <h1 className="font-display text-6xl md:text-8xl">Nos Événements</h1>
        </div>
      </section>

      <section className="py-20 px-6 bg-savania-bg">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {EVENTS.map((ev) => {
              const msg = `Bonjour SAVANIA,\nJe souhaite réserver pour l'événement : ${ev.name}\nDate : ${ev.date}\nNombre de personnes : \nNom : \nMerci`;
              return (
                <div key={ev.id} className="bg-white rounded-3xl overflow-hidden shadow-card bronze-border">
                  <div className="relative h-56">
                    <img src={ev.image} alt={ev.name} className="w-full h-full object-cover" loading="lazy" />
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-bronze text-[var(--dark)] text-xs font-medium">
                      {new Date(ev.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" })}
                    </span>
                    {ev.soldOut && <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[var(--destructive)] text-white text-xs">Complet</span>}
                  </div>
                  <div className="p-6">
                    <div className="text-bronze text-xs tracking-wider mb-2">{ev.type}</div>
                    <h3 className="font-display text-2xl mb-2">{ev.name}</h3>
                    <p className="text-sm text-muted-soft mb-4">{ev.description}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-soft mb-5">
                      <span className="flex items-center gap-1"><Clock size={14} /> {ev.time}</span>
                      <span className="flex items-center gap-1"><Calendar size={14} /> {formatPrice(ev.price)}</span>
                    </div>
                    <a
                      href={ev.soldOut ? undefined : whatsappLink(msg)}
                      target="_blank" rel="noreferrer"
                      className={`w-full inline-flex justify-center items-center gap-2 py-2.5 rounded-full text-sm ${
                        ev.soldOut ? "bg-surface text-muted-soft cursor-not-allowed" : "bg-[var(--primary)] text-white hover:bg-[var(--primary-light)]"
                      }`}
                    >
                      <MessageCircle size={16} /> {ev.soldOut ? "Complet" : "Réserver"}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Past events */}
      <section className="py-16 px-6 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="font-accent text-xs text-bronze mb-3">SOUVENIRS</div>
          <h2 className="font-display text-4xl mb-8">Événements passés</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6">
            {pastEvents.map((src, i) => (
              <img key={i} src={src} className="h-56 w-72 object-cover rounded-2xl flex-shrink-0 hover:scale-[1.02] transition-transform" alt="" loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-6 bg-savania-dark text-white text-center">
        <h2 className="font-display text-4xl mb-3">Restez informé de nos soirées</h2>
        <p className="text-white/60 mb-8">Recevez l'agenda et nos invitations privées.</p>
        <div className="max-w-md mx-auto flex gap-2">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="votre@email.com"
            className="flex-1 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/40 outline-none focus:border-bronze"
          />
          <button onClick={subscribe} className="px-6 py-3 rounded-full bg-bronze text-[var(--dark)] font-medium">S'abonner</button>
        </div>
      </section>
    </PageTransition>
  );
}
