import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import type { MenuItem } from "@/data/menuItems";
import { useCart } from "@/store/cartStore";
import { formatPrice } from "@/lib/whatsapp";

const badgeColors: Record<string, string> = {
  Signature: "bg-bronze text-[var(--dark)]",
  Végétarien: "bg-[var(--primary-light)] text-white",
  Épicé: "bg-[var(--destructive)] text-white",
};

export function ProductCard({ item, dark = false }: { item: MenuItem; dark?: boolean }) {
  const add = useCart((s) => s.add);
  const open = useCart((s) => s.open);

  const handleAdd = () => {
    add(item);
    open();
  };

  return (
    <motion.div
      layout
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`group rounded-3xl overflow-hidden flex flex-col shadow-card ${
        dark ? "bg-white/5 backdrop-blur-md border border-white/10 text-white" : "bg-white bronze-border"
      }`}
    >
      <div className="relative h-48 overflow-hidden">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className="px-2.5 py-1 text-[10px] tracking-wide rounded-full bg-black/50 text-white backdrop-blur-sm">
            {item.category}
          </span>
        </div>
        {item.badges?.map((b) => (
          <span key={b} className={`absolute top-3 right-3 px-2.5 py-1 text-[10px] font-medium tracking-wide rounded-full ${badgeColors[b]}`}>{b}</span>
        ))}
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className={`font-display text-xl leading-tight mb-1 ${dark ? "text-white" : "text-savania"}`}>{item.name}</h3>
        <p className={`text-sm mb-4 line-clamp-2 flex-1 ${dark ? "text-white/60" : "text-muted-soft"}`}>{item.description}</p>
        <div className="flex items-center justify-between">
          <span className="font-display text-2xl font-bold text-bronze">{formatPrice(item.price)}</span>
          <button
            onClick={handleAdd}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--primary)] text-white text-sm hover:bg-[var(--primary-light)] active:scale-95 transition-all"
          >
            <Plus size={14} /> Ajouter
          </button>
        </div>
      </div>
    </motion.div>
  );
}
