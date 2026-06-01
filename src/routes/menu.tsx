import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/PageTransition";
import { ProductCard } from "@/components/ProductCard";
import { MENU_ITEMS, CATEGORIES, type Category } from "@/data/menuItems";
import { Utensils, Wine, Coffee, Croissant, IceCream, Cigarette, LayoutGrid } from "lucide-react";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Notre Menu — SAVANIA Lomé" },
      { name: "description", content: "Découvrez notre carte : restaurant, bar, bubble tea, boulangerie, crémerie et shisha." },
    ],
  }),
  component: MenuPage,
});

const tabIcons: Record<string, any> = {
  Tout: LayoutGrid,
  Restaurant: Utensils,
  "Bar & Cocktails": Wine,
  "Bubble Tea": Coffee,
  Boulangerie: Croissant,
  Crémerie: IceCream,
  Shisha: Cigarette,
};

function MenuPage() {
  const [active, setActive] = useState<Category | "Tout">("Tout");
  const items = active === "Tout" ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === active);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=2000&q=80)" }} />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative text-center text-white px-6 pt-16">
          <div className="font-accent text-xs text-bronze mb-3">NOTRE CARTE</div>
          <h1 className="font-display text-6xl md:text-7xl">Notre Menu</h1>
        </div>
      </section>

      {/* Tabs */}
      <div className="sticky top-[68px] z-40 bg-savania-bg/95 backdrop-blur-lg border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {(["Tout", ...CATEGORIES] as const).map((cat) => {
              const Icon = tabIcons[cat];
              const isActive = active === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActive(cat as any)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm whitespace-nowrap transition-all ${
                    isActive ? "bg-[var(--primary)] text-white shadow-card" : "bg-surface text-savania hover:bg-surface/70"
                  }`}
                >
                  <Icon size={16} /> {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="py-16 px-6 linen-texture min-h-[60vh]">
        <div className="max-w-7xl mx-auto">
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <ProductCard item={item} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
