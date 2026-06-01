import { Plus, Minus, Trash2, X, MessageCircle, Send } from "lucide-react";
import { useCart } from "@/store/cartStore";
import { useOrders, linesToOrderItems } from "@/store/ordersStore";
import { formatPrice, whatsappLink } from "@/lib/whatsapp";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { toast } from "sonner";

export function CartDrawer() {
  const { lines, isOpen, close, setQty, remove, total, clear } = useCart();
  const addOrder = useOrders((s) => s.addOrder);
  const [tableName, setTableName] = useState("");

  const totalAmount = total();

  const sendWhatsApp = () => {
    const lineText = lines
      .map((l) => `- ${l.qty}x ${l.item.name} — ${formatPrice(l.item.price * l.qty)}`)
      .join("\n");
    const msg =
      `Bonjour SAVANIA,\nVoici ma commande :\n${lineText}\nTotal : ${formatPrice(totalAmount)}` +
      (tableName ? `\nTable / Nom : ${tableName}` : "") +
      `\nMerci`;
    window.open(whatsappLink(msg), "_blank");
  };

  const sendToReception = () => {
    if (lines.length === 0) return;
    addOrder({
      tableNumber: tableName || "—",
      guestName: tableName || "Client",
      items: linesToOrderItems(lines),
      totalPrice: totalAmount,
    });
    toast.success("Commande envoyée à la réception");
    clear();
    close();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/60"
            onClick={close}
          />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[420px] z-[71] bg-[var(--bg)] flex flex-col shadow-elegant"
          >
            <div className="flex items-center justify-between px-6 py-5 bg-savania-dark text-white">
              <div>
                <div className="font-accent text-xs text-bronze">Votre commande</div>
                <div className="font-display text-2xl">Panier</div>
              </div>
              <button onClick={close} className="p-2 hover:text-bronze"><X /></button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {lines.length === 0 ? (
                <div className="text-center py-20 text-muted-soft">
                  <p className="font-display text-2xl mb-2">Votre panier est vide</p>
                  <p className="text-sm">Ajoutez quelques délices à votre panier.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {lines.map((l) => (
                    <div key={l.item.id} className="flex gap-3 bg-white rounded-2xl p-3 shadow-card">
                      <img src={l.item.image} alt={l.item.name} className="w-16 h-16 rounded-xl object-cover" loading="lazy" />
                      <div className="flex-1">
                        <div className="text-sm font-medium leading-tight">{l.item.name}</div>
                        <div className="text-bronze font-display font-bold">{formatPrice(l.item.price)}</div>
                        <div className="flex items-center justify-between mt-1">
                          <div className="flex items-center gap-2">
                            <button onClick={() => setQty(l.item.id, l.qty - 1)} className="w-7 h-7 rounded-full bg-surface flex items-center justify-center"><Minus size={14} /></button>
                            <span className="w-6 text-center text-sm">{l.qty}</span>
                            <button onClick={() => setQty(l.item.id, l.qty + 1)} className="w-7 h-7 rounded-full bg-surface flex items-center justify-center"><Plus size={14} /></button>
                          </div>
                          <button onClick={() => remove(l.item.id)} className="text-muted-soft hover:text-[var(--destructive)]"><Trash2 size={16} /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t bronze-hairline p-6 space-y-3 bg-surface/60">
                <input
                  value={tableName}
                  onChange={(e) => setTableName(e.target.value)}
                  placeholder="Table ou nom (optionnel)"
                  className="w-full px-4 py-2.5 rounded-full bg-white text-sm outline-none focus:ring-2 ring-bronze"
                />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-soft">Total</span>
                  <span className="font-display text-2xl font-bold text-bronze">{formatPrice(totalAmount)}</span>
                </div>
                <button onClick={sendWhatsApp} className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#25D366] text-white font-medium hover:opacity-90">
                  <MessageCircle size={18} /> Commander via WhatsApp
                </button>
                <button onClick={sendToReception} className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[var(--primary)] text-white font-medium hover:bg-[var(--primary-light)]">
                  <Send size={18} /> Envoyer à la réception
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
