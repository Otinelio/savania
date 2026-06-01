import { createFileRoute } from "@tanstack/react-router";
import { useOrders } from "@/store/ordersStore";
import { formatPrice } from "@/lib/whatsapp";
import { ShoppingBag, Coins, Users, Calendar } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const orders = useOrders((s) => s.orders);
  const today = orders.filter((o) => new Date(o.timestamp).toDateString() === new Date().toDateString());
  const revenue = today.reduce((a, o) => a + o.totalPrice, 0);
  const activeTables = new Set(orders.filter((o) => o.status !== "Servi" && o.status !== "Annulé").map((o) => o.tableNumber)).size;

  const kpis = [
    { icon: ShoppingBag, label: "Commandes aujourd'hui", value: today.length, color: "bg-bronze text-[var(--dark)]" },
    { icon: Coins, label: "Revenus", value: formatPrice(revenue), color: "bg-[var(--primary)] text-white" },
    { icon: Users, label: "Tables actives", value: activeTables, color: "bg-blue-500/30 text-blue-200" },
    { icon: Calendar, label: "Événements ce mois", value: 3, color: "bg-purple-500/30 text-purple-200" },
  ];

  return (
    <div>
      <div className="font-accent text-xs text-bronze mb-2">VUE D'ENSEMBLE</div>
      <h1 className="font-display text-5xl mb-8">Tableau de bord</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {kpis.map((k) => (
          <div key={k.label} className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${k.color}`}><k.icon size={18} /></div>
            <div className="font-display text-3xl font-bold">{k.value}</div>
            <div className="text-white/50 text-xs mt-1">{k.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <h2 className="font-display text-2xl mb-4">Dernières commandes</h2>
        {orders.length === 0 ? (
          <p className="text-white/40 py-8 text-center">Aucune commande pour l'instant.</p>
        ) : (
          <div className="space-y-2">
            {orders.slice(0, 5).map((o) => (
              <div key={o.id} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                <div>
                  <span className="text-bronze font-medium">Table {o.tableNumber}</span>
                  <span className="text-white/40 text-sm ml-3">{o.guestName} · {o.items.length} articles</span>
                </div>
                <span className="font-display font-bold">{formatPrice(o.totalPrice)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
