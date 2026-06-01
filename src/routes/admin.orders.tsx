import { createFileRoute } from "@tanstack/react-router";
import { useOrders } from "@/store/ordersStore";
import { formatPrice } from "@/lib/whatsapp";
import { Download } from "lucide-react";

export const Route = createFileRoute("/admin/orders")({ component: AdminOrders });

function AdminOrders() {
  const orders = useOrders((s) => s.orders);

  const exportCsv = () => {
    const header = "Table,Client,Articles,Total,Statut,Date\n";
    const rows = orders.map((o) =>
      `${o.tableNumber},"${o.guestName}","${o.items.map((i) => `${i.qty}x ${i.name}`).join("; ")}",${o.totalPrice},${o.status},${new Date(o.timestamp).toISOString()}`
    ).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `savania-commandes-${Date.now()}.csv`; a.click();
  };

  return (
    <div>
      <div className="flex items-end justify-between mb-8 flex-wrap gap-3">
        <div>
          <div className="font-accent text-xs text-bronze mb-2">HISTORIQUE</div>
          <h1 className="font-display text-5xl">Commandes</h1>
        </div>
        <button onClick={exportCsv} className="flex items-center gap-2 px-5 py-2.5 rounded-full bronze-border text-bronze">
          <Download size={16} /> Exporter CSV
        </button>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden overflow-x-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead className="bg-white/5 text-white/60 text-xs uppercase">
            <tr>
              <th className="text-left p-4">Date</th>
              <th className="text-left p-4">Table</th>
              <th className="text-left p-4">Client</th>
              <th className="text-left p-4">Articles</th>
              <th className="text-left p-4">Total</th>
              <th className="text-left p-4">Statut</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 && (
              <tr><td colSpan={6} className="text-center p-10 text-white/40">Aucune commande enregistrée.</td></tr>
            )}
            {orders.map((o) => (
              <tr key={o.id} className="border-t border-white/5">
                <td className="p-4 text-white/60">{new Date(o.timestamp).toLocaleString("fr-FR")}</td>
                <td className="p-4 text-bronze font-medium">{o.tableNumber}</td>
                <td className="p-4">{o.guestName}</td>
                <td className="p-4 text-white/70">{o.items.length}</td>
                <td className="p-4 font-display font-bold">{formatPrice(o.totalPrice)}</td>
                <td className="p-4 text-white/70">{o.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
