import { createFileRoute } from "@tanstack/react-router";
import { PageTransition } from "@/components/PageTransition";
import { MapPin, Phone, Clock, Instagram, Facebook, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { whatsappLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — SAVANIA Lomé" },
      { name: "description", content: "Nous trouver, nos horaires et nos coordonnées." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "Information", message: "" });
  const send = () => {
    const msg = `Bonjour SAVANIA,\nNom : ${form.name}\nEmail : ${form.email}\nObjet : ${form.subject}\nMessage : ${form.message}\nMerci`;
    window.open(whatsappLink(msg), "_blank");
  };

  return (
    <PageTransition>
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=2000&q=80)" }} />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative text-center text-white pt-16">
          <div className="font-accent text-xs text-bronze mb-3">CONTACT</div>
          <h1 className="font-display text-6xl md:text-7xl">Nous Trouver</h1>
        </div>
      </section>

      <section className="py-20 px-6 bg-savania-bg">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          <div>
            <div className="font-accent text-xs text-bronze mb-3">COORDONNÉES</div>
            <h2 className="font-display text-4xl mb-8">Restons en contact</h2>
            <div className="space-y-5 mb-10">
              <div className="flex gap-4"><MapPin className="text-bronze flex-shrink-0 mt-1" /><div><div className="font-medium">Adresse</div><div className="text-muted-soft text-sm">Lomé, Togo</div></div></div>
              <div className="flex gap-4"><Phone className="text-bronze flex-shrink-0 mt-1" /><div><div className="font-medium">Téléphone</div><div className="text-muted-soft text-sm">+228 XX XX XX XX</div></div></div>
              <div className="flex gap-4"><Clock className="text-bronze flex-shrink-0 mt-1" /><div><div className="font-medium">Horaires</div><div className="text-muted-soft text-sm">Lun–Jeu 12h–00h<br />Ven–Dim 10h–03h</div></div></div>
            </div>
            <div className="rounded-2xl overflow-hidden h-72 shadow-card mb-8">
              <iframe
                title="map"
                src="https://www.google.com/maps?q=Lome,+Togo&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
            <div className="flex gap-3">
              <a href="https://instagram.com/savaniaa.tg" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-[var(--primary)] text-white flex items-center justify-center hover:bg-bronze hover:text-[var(--dark)] transition-colors"><Instagram size={20} /></a>
              <a href="#" className="w-12 h-12 rounded-full bg-[var(--primary)] text-white flex items-center justify-center hover:bg-bronze hover:text-[var(--dark)] transition-colors"><Facebook size={20} /></a>
              <a href={whatsappLink("Bonjour SAVANIA")} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center"><MessageCircle size={20} /></a>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-elegant bronze-border">
            <h3 className="font-display text-3xl mb-6">Écrivez-nous</h3>
            <div className="space-y-4">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nom" className="w-full px-5 py-3 rounded-full bg-surface outline-none focus:ring-2 ring-bronze" />
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" className="w-full px-5 py-3 rounded-full bg-surface outline-none focus:ring-2 ring-bronze" />
              <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full px-5 py-3 rounded-full bg-surface outline-none focus:ring-2 ring-bronze">
                <option>Information</option>
                <option>Réservation</option>
                <option>Privatisation</option>
                <option>Partenariat</option>
              </select>
              <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Votre message" rows={5} className="w-full px-5 py-3 rounded-3xl bg-surface outline-none focus:ring-2 ring-bronze resize-none" />
              <button onClick={send} className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[var(--primary)] text-white hover:bg-[var(--primary-light)]">
                <Send size={16} /> Envoyer via WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
