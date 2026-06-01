import { createFileRoute } from "@tanstack/react-router";
import { MENU_ITEMS } from "@/data/menuItems";
import { useState } from "react";
import { formatPrice } from "@/lib/whatsapp";
import { Pencil, Trash2 } from "lucide-react";

export const Route = createFileRoute("/admin/menu")({ component: AdminMenu });

function AdminMenu() {
  const [items] = useState(MENU_ITEMS);

  return (
    <div>
      <div className="font-accent text-xs text-bronze mb-2">CARTE</div>
      <h1 className="font-display text-5xl mb-8">Gestion du menu</h1>

      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-white/5 text-white/60 text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left p-4">Produit</th>
              <th className="text-left p-4">Catégorie</th>
              <th className="text-left p-4">Prix</th>
              <th className="text-left p-4">Statut</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id} className="border-t border-white/5">
                <td className="p-4 flex items-center gap-3"><img src={it.image} className="w-10 h-10 rounded-lg object-cover" alt="" /><span>{it.name}</span></td>
                <td className="p-4 text-white/60">{it.category}</td>
                <td className="p-4 text-bronze font-medium">{formatPrice(it.price)}</td>
                <td className="p-4"><span className="inline-flex items-center gap-1.5 text-green-300 text-xs"><span className="w-1.5 h-1.5 rounded-full bg-green-400" /> Actif</span></td>
                <td className="p-4 text-right">
                  <div className="inline-flex gap-2">
                    <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10"><Pencil size={14} /></button>
                    <button className="p-2 rounded-lg bg-red-500/10 text-red-300 hover:bg-red-500/20"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
