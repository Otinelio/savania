import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, LogOut } from "lucide-react";
import { PinGate } from "@/components/PinGate";
import { OrderCard } from "@/components/OrderCard";
import { useOrders, type OrderStatus } from "@/store/ordersStore";
import { formatPrice } from "@/lib/whatsapp";

export const Route = createFileRoute("/reception")({
  head: () => ({ meta: [{ title: "Réception — SAVANIA" }, { name: "robots", content: "noindex" }] }),
  component: () => <PinGate expected="9999" label="ACCÈS RÉCEPTION"><ReceptionDashboard /></PinGate>,
});

const TABLE_COUNT = 15;

function ReceptionDashboard() {
  const { orders, setStatus, remove, hydrate } = useOrders();
  const [filter, setFilter] = useState<"Tout" | OrderStatus>("Tout");
  const [now, setNow] = useState(new Date());
  const [sound, setSound] = useState(true);
  const lastCount = useRef(orders.length);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const poll = setInterval(() => hydrate(), 3000);
    return () => clearInterval(poll);
  }, [hydrate]);

  useEffect(() => {
    if (orders.length > lastCount.current && sound) {
      try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.15);
        g.gain.setValueAtTime(0.2, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(); osc.stop(ctx.currentTime + 0.4);
      } catch {}
    }
    lastCount.current = orders.length;
  }, [orders.length, sound]);

  const filtered = filter === "Tout" ? orders : orders.filter((o) => o.status === filter);
  const today = orders.filter((o) => new Date(o.timestamp).toDateString() === new Date().toDateString());
  const revenue = today.reduce((a, o) => a + o.totalPrice, 0);
  const pending = orders.filter((o) => o.status === "En attente").length;
  const served = today.filter((o) => o.status === "Servi").length;

  const topDish = (() => {
    const counts: Record<string, number> = {};
    today.forEach((o) => o.items.forEach((i) => { counts[i.name] = (counts[i.name] || 0) + i.qty; }));
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    return sorted[0]?.[0] || "—";
  })();

  const tableStatus = (n: number) => {
    const active = orders.find((o) => o.tableNumber === String(n) && o.status !== "Servi" && o.status !== "Annulé");
    if (!active) return "free";
    return active.status === "En attente" ? "pending" : "active";
  };

  const logout = () => { sessionStorage.removeItem("pin_1234"); location.reload(); };

  return (
    <div className="min-h-screen bg-savania-dark text-white">
      {/* Top bar */}
      <header className="bg-black/30 backdrop-blur border-b border-white/10 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-6">
          <div className="font-display text-2xl text-bronze font-bold">SAVANIA</div>
          <span className="font-accent text-xs text-white/60">RÉCEPTION</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="font-display text-2xl">{now.toLocaleTimeString("fr-FR")}</span>
          <button onClick={() => setSound(!sound)} className="text-white/70 hover:text-bronze">{sound ? <Volume2 /> : <VolumeX />}</button>
          <button onClick={logout} className="flex items-center gap-2 text-sm text-white/70 hover:text-bronze"><LogOut size={16} /> Déconnexion</button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_280px] gap-6 p-6">
        {/* LEFT panel */}
        <aside className="space-y-4">
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
            <div className="font-accent text-xs text-bronze mb-3">FILTRES</div>
            <div className="space-y-1">
              {(["Tout", "En attente", "Confirmé", "Servi"] as const).map((f) => (
                <button key={f} onClick={() => setFilter(f)} className={`w-full text-left px-3 py-2 rounded-lg text-sm ${filter === f ? "bg-bronze text-[var(--dark)]" : "text-white/70 hover:bg-white/5"}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10 space-y-3">
            <div className="font-accent text-xs text-bronze mb-2">AUJOURD'HUI</div>
            <Stat label="Commandes" v={today.length} />
            <Stat label="Revenue" v={formatPrice(revenue)} />
            <Stat label="En attente" v={pending} accent />
            <Stat label="Servies" v={served} />
            <div className="pt-3 border-t border-white/10">
              <div className="text-white/50 text-xs mb-1">Plat le plus commandé</div>
              <div className="text-bronze text-sm font-medium">{topDish}</div>
            </div>
          </div>
        </aside>

        {/* CENTER — orders */}
        <main className="space-y-4">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-white/40 bg-white/5 rounded-3xl border border-white/10">
              Aucune commande {filter !== "Tout" ? `(${filter})` : ""} pour le moment.
            </div>
          ) : (
            <AnimatePresence>
              {filtered.map((o) => (
                <OrderCard key={o.id} order={o} onStatus={(s) => setStatus(o.id, s)} onRemove={() => remove(o.id)} />
              ))}
            </AnimatePresence>
          )}
        </main>

        {/* RIGHT — tables */}
        <aside className="bg-white/5 rounded-2xl p-4 border border-white/10 h-fit sticky top-24">
          <div className="font-accent text-xs text-bronze mb-3">TABLES</div>
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: TABLE_COUNT }, (_, i) => i + 1).map((n) => {
              const s = tableStatus(n);
              const colors: Record<string, string> = {
                free: "bg-green-500/20 text-green-300 border-green-500/30",
                pending: "bg-amber-500/20 text-amber-300 border-amber-500/30",
                active: "bg-blue-500/20 text-blue-300 border-blue-500/30",
              };
              return (
                <div key={n} className={`aspect-square rounded-xl border flex items-center justify-center font-display text-lg ${colors[s]}`}>
                  {n}
                </div>
              );
            })}
          </div>
          <div className="mt-4 space-y-1.5 text-xs text-white/60">
            <Legend color="bg-green-400" label="Libre" />
            <Legend color="bg-amber-400" label="En attente" />
            <Legend color="bg-blue-400" label="En service" />
          </div>
        </aside>
      </div>
    </div>
  );
}

function Stat({ label, v, accent }: { label: string; v: any; accent?: boolean }) {
  return (
    <div className="flex justify-between items-baseline">
      <span className="text-white/50 text-xs">{label}</span>
      <span className={`font-display text-xl font-bold ${accent ? "text-amber-300" : "text-white"}`}>{v}</span>
    </div>
  );
}
function Legend({ color, label }: { color: string; label: string }) {
  return <div className="flex items-center gap-2"><span className={`w-2 h-2 rounded-full ${color}`} /> {label}</div>;
}
