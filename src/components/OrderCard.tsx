import { motion } from "framer-motion";
import type { SavaniaOrder, OrderStatus } from "@/store/ordersStore";
import { formatPrice } from "@/lib/whatsapp";
import { Check, ChevronRight, Archive } from "lucide-react";

const statusConfig: Record<OrderStatus, { color: string; border: string; label: string }> = {
  "En attente": { color: "bg-amber-400", border: "border-l-amber-400", label: "En attente" },
  "Confirmé": { color: "bg-blue-400", border: "border-l-blue-400", label: "Confirmé" },
  "Servi": { color: "bg-green-400", border: "border-l-green-400", label: "Servi" },
  "Annulé": { color: "bg-red-400", border: "border-l-red-400", label: "Annulé" },
};

function timeAgo(ts: number) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return "à l'instant";
  if (s < 3600) return `il y a ${Math.floor(s / 60)} min`;
  return `il y a ${Math.floor(s / 3600)} h`;
}

export function OrderCard({
  order, onStatus, onRemove,
}: {
  order: SavaniaOrder;
  onStatus: (s: OrderStatus) => void;
  onRemove: () => void;
}) {
  const cfg = statusConfig[order.status];
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 50 }}
      className={`bg-white/5 backdrop-blur border border-white/10 border-l-4 ${cfg.border} rounded-2xl p-5`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="px-3 py-1 rounded-full bg-bronze text-[var(--dark)] text-xs font-bold">Table {order.tableNumber}</span>
            <span className="text-white text-sm">{order.guestName}</span>
          </div>
          <div className="text-white/40 text-xs">{timeAgo(order.timestamp)}</div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${cfg.color}`} />
          <span className="text-xs text-white/80">{cfg.label}</span>
        </div>
      </div>

      <ul className="space-y-1 mb-4 text-sm text-white/80">
        {order.items.map((it) => (
          <li key={it.id} className="flex justify-between">
            <span><span className="text-bronze">{it.qty}×</span> {it.name}</span>
            <span className="text-white/50">{formatPrice(it.price * it.qty)}</span>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between pt-3 border-t border-white/10">
        <span className="text-bronze font-display font-bold text-xl">{formatPrice(order.totalPrice)}</span>
        <div className="flex gap-2">
          {order.status === "En attente" && (
            <button onClick={() => onStatus("Confirmé")} className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-blue-500/20 text-blue-300 text-xs hover:bg-blue-500/30">
              <Check size={12} /> Confirmer
            </button>
          )}
          {order.status === "Confirmé" && (
            <button onClick={() => onStatus("Servi")} className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-green-500/20 text-green-300 text-xs hover:bg-green-500/30">
              <ChevronRight size={12} /> Marquer servi
            </button>
          )}
          {order.status === "Servi" && (
            <button onClick={onRemove} className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 text-white/70 text-xs hover:bg-white/20">
              <Archive size={12} /> Archiver
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
