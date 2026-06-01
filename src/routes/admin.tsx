import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { PinGate } from "@/components/PinGate";
import { LayoutDashboard, UtensilsCrossed, CalendarDays, QrCode, ListOrdered, BarChart3, LogOut } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — SAVANIA" }, { name: "robots", content: "noindex" }] }),
  component: () => <PinGate expected="9999" label="ACCÈS ADMINISTRATION"><AdminLayout /></PinGate>,
});

const nav = [
  { to: "/admin", label: "Tableau de bord", icon: LayoutDashboard, exact: true },
  { to: "/admin/menu", label: "Gestion Menu", icon: UtensilsCrossed },
  { to: "/admin/events", label: "Événements", icon: CalendarDays },
  { to: "/admin/qr", label: "Codes QR Tables", icon: QrCode },
  { to: "/admin/orders", label: "Historique commandes", icon: ListOrdered },
  { to: "/admin/stats", label: "Statistiques", icon: BarChart3 },
];

function AdminLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const logout = () => { sessionStorage.removeItem("pin_5678"); location.reload(); };

  return (
    <div className="min-h-screen bg-savania-dark text-white grid grid-cols-1 lg:grid-cols-[260px_1fr]">
      <aside className="lg:min-h-screen bg-black/30 border-r border-white/10 p-6 flex flex-col">
        <div className="mb-10">
          <div className="font-display text-2xl text-bronze font-bold">SAVANIA</div>
          <div className="font-accent text-xs text-white/50">ADMIN</div>
        </div>
        <nav className="flex-1 space-y-1">
          {nav.map((n) => {
            const active = n.exact ? pathname === n.to : pathname.startsWith(n.to);
            return (
              <Link key={n.to} to={n.to} className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm ${active ? "bg-bronze text-[var(--dark)]" : "text-white/70 hover:bg-white/5"}`}>
                <n.icon size={16} /> {n.label}
              </Link>
            );
          })}
        </nav>
        <button onClick={logout} className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-white/60 hover:bg-white/5 mt-6">
          <LogOut size={16} /> Déconnexion
        </button>
      </aside>
      <main className="p-8 overflow-x-hidden"><Outlet /></main>
    </div>
  );
}
