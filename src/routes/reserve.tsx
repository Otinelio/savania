import { createFileRoute } from "@tanstack/react-router";
import { PageTransition } from "@/components/PageTransition";
import { useState } from "react";
import { Calendar, Clock, Users, MessageCircle, Minus, Plus } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/reserve")({
  head: () => ({
    meta: [
      { title: "Réservation — SAVANIA Lomé" },
      { name: "description", content: "Réservez votre table à SAVANIA Lomé via WhatsApp." },
    ],
  }),
  component: ReservePage,
});

function ReservePage() {
  const [f, setF] = useState({
    name: "", phone: "", email: "", date: "", time: "20:00",
    guests: 2, occasion: "Aucune", requests: "",
  });

  const submit = () => {
    const msg = `Bonjour SAVANIA,\nJe souhaite réserver une table.\nNom : ${f.name}\nDate : ${f.date}\nHeure : ${f.time}\nNombre de personnes : ${f.guests}\nOccasion : ${f.occasion}\nDemandes spéciales : ${f.requests}\nMerci`;
    window.open(whatsappLink(msg), "_blank");
  };

  const slots = Array.from({ length: 13 }, (_, i) => `${(12 + i).toString().padStart(2, "0")}:00`).concat(["00:00"]);

  return (
    <PageTransition>
      <section className="min-h-screen pt-24 flex items-center relative overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-2">
          <div className="bg-savania-dark" />
          <div className="bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80)", filter: "blur(2px)" }} />
        </div>
        <div className="absolute inset-0 bg-[var(--dark)]/40" />

        <div className="relative max-w-2xl mx-auto px-6 py-12 w-full">
          <div className="bg-white rounded-3xl p-10 shadow-elegant bronze-border">
            <div className="text-center mb-8">
              <div className="font-accent text-xs text-bronze mb-2">RÉSERVATION</div>
              <h1 className="font-display text-5xl">Réservez votre table</h1>
              <p className="text-muted-soft mt-2 text-sm">Confirmation rapide via WhatsApp.</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Nom complet" className="px-5 py-3 rounded-2xl bg-surface outline-none focus:ring-2 ring-bronze" />
                <input value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} placeholder="Téléphone" className="px-5 py-3 rounded-2xl bg-surface outline-none focus:ring-2 ring-bronze" />
              </div>
              <input value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="Email (optionnel)" className="w-full px-5 py-3 rounded-2xl bg-surface outline-none focus:ring-2 ring-bronze" />

              <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-bronze" />
                  <input type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} className="w-full pl-11 pr-4 py-3 rounded-2xl bg-surface outline-none focus:ring-2 ring-bronze" />
                </div>
                <div className="relative">
                  <Clock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-bronze pointer-events-none" />
                  <select value={f.time} onChange={(e) => setF({ ...f, time: e.target.value })} className="w-full pl-11 pr-4 py-3 rounded-2xl bg-surface outline-none focus:ring-2 ring-bronze">
                    {slots.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between bg-surface rounded-2xl px-5 py-3">
                <span className="flex items-center gap-2 text-sm"><Users size={16} className="text-bronze" /> Personnes</span>
                <div className="flex items-center gap-3">
                  <button onClick={() => setF({ ...f, guests: Math.max(1, f.guests - 1) })} className="w-8 h-8 rounded-full bg-white"><Minus size={14} className="mx-auto" /></button>
                  <span className="w-6 text-center font-display text-xl">{f.guests}</span>
                  <button onClick={() => setF({ ...f, guests: f.guests + 1 })} className="w-8 h-8 rounded-full bg-white"><Plus size={14} className="mx-auto" /></button>
                </div>
              </div>

              <select value={f.occasion} onChange={(e) => setF({ ...f, occasion: e.target.value })} className="w-full px-5 py-3 rounded-2xl bg-surface outline-none focus:ring-2 ring-bronze">
                <option>Aucune</option>
                <option>Anniversaire</option>
                <option>Dîner d'affaires</option>
                <option>Romantique</option>
                <option>Autre</option>
              </select>

              <textarea value={f.requests} onChange={(e) => setF({ ...f, requests: e.target.value })} placeholder="Demandes spéciales" rows={3} className="w-full px-5 py-3 rounded-2xl bg-surface outline-none focus:ring-2 ring-bronze resize-none" />

              <button onClick={submit} className="w-full flex items-center justify-center gap-2 py-4 rounded-full bg-[var(--primary)] text-white font-medium hover:bg-[var(--primary-light)]">
                <MessageCircle size={18} /> Réserver via WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
