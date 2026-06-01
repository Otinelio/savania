import { createFileRoute } from "@tanstack/react-router";
import { PageTransition } from "@/components/PageTransition";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Galerie — SAVANIA Lomé" },
      { name: "description", content: "Photos et ambiances de SAVANIA : restaurant, rooftop, piscine et événements." },
    ],
  }),
  component: GalleryPage,
});

interface Photo { src: string; cat: string; }
const PHOTOS: Photo[] = [
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000&q=80", cat: "Restaurant" },
  { src: "https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=1000&q=80", cat: "Piscine" },
  { src: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=1000&q=80", cat: "Rooftop" },
  { src: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=1000&q=80", cat: "Bar" },
  { src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000&q=80", cat: "Gym" },
  { src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1000&q=80", cat: "Événements" },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1000&q=80", cat: "Restaurant" },
  { src: "https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=1000&q=80", cat: "Piscine" },
  { src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000&q=80", cat: "Rooftop" },
  { src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=1000&q=80", cat: "Bar" },
  { src: "https://images.unsplash.com/photo-1574391884720-bbc049ec09ad?w=1000&q=80", cat: "Événements" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&q=80", cat: "Restaurant" },
];

const CATS = ["Tout", "Restaurant", "Bar", "Piscine", "Rooftop", "Gym", "Événements"];

function GalleryPage() {
  const [cat, setCat] = useState("Tout");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const filtered = cat === "Tout" ? PHOTOS : PHOTOS.filter((p) => p.cat === cat);

  const next = () => setLightbox((i) => (i === null ? 0 : (i + 1) % filtered.length));
  const prev = () => setLightbox((i) => (i === null ? 0 : (i - 1 + filtered.length) % filtered.length));

  return (
    <PageTransition>
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-3">
          {PHOTOS.slice(0, 3).map((p, i) => <img key={i} src={p.src} className="w-full h-full object-cover" alt="" />)}
        </div>
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative text-center text-white pt-16">
          <div className="font-accent text-xs text-bronze mb-3">PHOTOTHÈQUE</div>
          <h1 className="font-display text-6xl md:text-7xl">Galerie</h1>
        </div>
      </section>

      <div className="sticky top-[68px] z-30 bg-savania-bg/95 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {CATS.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`px-5 py-2 rounded-full text-sm ${cat === c ? "bg-[var(--primary)] text-white" : "bg-surface"}`}>{c}</button>
            ))}
          </div>
        </div>
      </div>

      <section className="py-12 px-6 bg-savania-bg">
        <motion.div layout className="max-w-7xl mx-auto columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          <AnimatePresence>
            {filtered.map((p, i) => (
              <motion.div
                key={p.src + i}
                layout
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onClick={() => setLightbox(i)}
                className="break-inside-avoid rounded-2xl overflow-hidden cursor-pointer group relative"
              >
                <img src={p.src} className="w-full hover:scale-110 transition-transform duration-700" alt="" loading="lazy" />
                <div className="absolute inset-0 bg-[var(--dark)]/0 group-hover:bg-[var(--dark)]/60 transition-all flex items-center justify-center">
                  <Maximize2 className="text-bronze opacity-0 group-hover:opacity-100" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/95 flex items-center justify-center p-6"
          >
            <button onClick={() => setLightbox(null)} className="absolute top-6 right-6 text-white p-3"><X size={28} /></button>
            <button onClick={prev} className="absolute left-6 text-white p-3 hover:text-bronze"><ChevronLeft size={36} /></button>
            <button onClick={next} className="absolute right-6 text-white p-3 hover:text-bronze"><ChevronRight size={36} /></button>
            <img src={filtered[lightbox].src} className="max-w-[90vw] max-h-[85vh] object-contain rounded-2xl" alt="" />
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
