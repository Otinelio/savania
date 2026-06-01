import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ShoppingBag, Check, ArrowLeft, Send, X } from "lucide-react";
import { MENU_ITEMS, CATEGORIES, type Category } from "@/data/menuItems";
import { useCart } from "@/store/cartStore";
import { useOrders, linesToOrderItems } from "@/store/ordersStore";
import { formatPrice } from "@/lib/whatsapp";

export const Route = createFileRoute("/table/$tableNumber")({
  head: () => ({
    meta: [{ title: "Commande Table — SAVANIA" }, { name: "robots", content: "noindex" }],
  }),
  component: TablePage,
});

function TablePage() {
  const { tableNumber } = Route.useParams();
  const [step, setStep] = useState<"welcome" | "menu" | "confirmed">("welcome");
  const [guestName, setGuestName] = useState("");
  const [guests, setGuests] = useState(2);
  const [cat, setCat] = useState<Category | "Tout">("Tout");
  const [cartOpen, setCartOpen] = useState(false);
  const { lines, add, setQty, remove, total, clear, count } = useCart();
  const addOrder = useOrders((s) => s.addOrder);

  useEffect(() => {
    const stored = sessionStorage.getItem(`table_${tableNumber}`);
    if (stored) {
      const { name, guests } = JSON.parse(stored);
      setGuestName(name);
      setGuests(guests);
      setStep("menu");
    }
  }, [tableNumber]);

  const startOrder = () => {
    if (!guestName) return;
    sessionStorage.setItem(`table_${tableNumber}`, JSON.stringify({ name: guestName, guests }));
    setStep("menu");
  };

  const placeOrder = () => {
    if (lines.length === 0) return;
    addOrder({
      tableNumber,
      guestName,
      guests,
      items: linesToOrderItems(lines),
      totalPrice: total(),
    });
    clear();
    setCartOpen(false);
    setStep("confirmed");
  };

  const items = cat === "Tout" ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === cat);
  const totalAmount = total();
  const cartCount = count();

  return (
    <div className="min-h-screen bg-savania-dark text-white relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 ambient-glow pointer-events-none animate-pulse" style={{ animationDuration: "8s" }} />

      {/* Floating leaves */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-bronze/30 animate-float-leaf"
          style={{
            top: `${10 + i * 15}%`,
            left: `${(i * 17) % 100}%`,
            animationDelay: `${i * 1.5}s`,
            animationDuration: `${6 + i}s`,
          }}
        />
      ))}

      {/* Header */}
      <header className="relative z-10 pt-10 pb-6 text-center">
        <div className="font-display text-4xl font-bold text-bronze">SAVANIA</div>
        <div className="inline-flex mt-3 px-4 py-1 rounded-full bronze-border text-bronze text-xs tracking-widest">
          TABLE {tableNumber}
        </div>
      </header>
      <div className="bronze-hairline max-w-md mx-auto mb-2" />

      {/* STEP 1 — WELCOME */}
      {step === "welcome" && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 max-w-md mx-auto px-6 pt-10">
          <h1 className="font-display text-4xl text-center mb-2">Bienvenue à la Table <span className="text-bronze">{tableNumber}</span></h1>
          <p className="text-white/60 text-center mb-8 text-sm">Indiquez vos informations pour commencer.</p>
          <div className="space-y-4">
            <input value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="Votre prénom" className="w-full px-5 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 outline-none focus:border-bronze" />
            <div className="flex items-center justify-between bg-white/10 rounded-2xl px-5 py-3 border border-white/20">
              <span className="text-sm">Nombre de couverts</span>
              <div className="flex items-center gap-3">
                <button onClick={() => setGuests(Math.max(1, guests - 1))} className="w-8 h-8 rounded-full bg-white/10"><Minus size={14} className="mx-auto" /></button>
                <span className="w-6 text-center font-display text-xl text-bronze">{guests}</span>
                <button onClick={() => setGuests(guests + 1)} className="w-8 h-8 rounded-full bg-white/10"><Plus size={14} className="mx-auto" /></button>
              </div>
            </div>
            <button onClick={startOrder} disabled={!guestName} className="w-full py-4 rounded-full bg-bronze text-[var(--dark)] font-medium disabled:opacity-40">
              Commencer ma commande
            </button>
          </div>
        </motion.div>
      )}

      {/* STEP 2 — MENU */}
      {step === "menu" && (
        <div className="relative z-10 pb-32">
          <div className="sticky top-0 z-20 bg-[var(--dark)]/95 backdrop-blur-lg py-4 px-4 overflow-x-auto">
            <div className="flex gap-2 min-w-max">
              {(["Tout", ...CATEGORIES] as const).map((c) => (
                <button key={c} onClick={() => setCat(c as any)} className={`px-4 py-2 rounded-full text-xs whitespace-nowrap ${cat === c ? "bg-bronze text-[var(--dark)]" : "bg-white/10 text-white/80"}`}>{c}</button>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                className="flex gap-3 bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-3"
              >
                <img src={item.image} alt={item.name} loading="lazy" className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm leading-tight">{item.name}</h3>
                  <p className="text-white/50 text-xs line-clamp-1 mt-0.5">{item.description}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-display text-lg text-bronze font-bold">{formatPrice(item.price)}</span>
                    <button onClick={() => add(item)} className="w-9 h-9 rounded-full bg-bronze text-[var(--dark)] flex items-center justify-center hover:scale-110 transition-transform">
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Floating cart button */}
          {cartCount > 0 && (
            <motion.button
              initial={{ y: 100 }} animate={{ y: 0 }}
              onClick={() => setCartOpen(true)}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-6 py-3 rounded-full bg-bronze text-[var(--dark)] shadow-elegant font-medium"
            >
              <ShoppingBag size={18} /> {cartCount} article{cartCount > 1 ? "s" : ""} · {formatPrice(totalAmount)}
            </motion.button>
          )}

          {/* Cart sheet */}
          <AnimatePresence>
            {cartOpen && (
              <>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)} className="fixed inset-0 z-40 bg-black/70" />
                <motion.div
                  initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
                  transition={{ type: "spring", damping: 28 }}
                  className="fixed bottom-0 inset-x-0 z-50 bg-[var(--dark)] rounded-t-3xl bronze-border border-b-0 max-h-[85vh] flex flex-col"
                >
                  <div className="flex items-center justify-between p-6 bronze-hairline">
                    <h3 className="font-display text-2xl">Votre commande</h3>
                    <button onClick={() => setCartOpen(false)}><X /></button>
                  </div>
                  <div className="flex-1 overflow-y-auto p-6 space-y-3">
                    {lines.map((l) => (
                      <div key={l.item.id} className="flex items-center gap-3">
                        <img src={l.item.image} alt="" className="w-14 h-14 rounded-xl object-cover" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm truncate">{l.item.name}</div>
                          <div className="text-bronze text-sm font-display font-bold">{formatPrice(l.item.price * l.qty)}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => setQty(l.item.id, l.qty - 1)} className="w-7 h-7 rounded-full bg-white/10"><Minus size={12} className="mx-auto" /></button>
                          <span className="w-5 text-center">{l.qty}</span>
                          <button onClick={() => setQty(l.item.id, l.qty + 1)} className="w-7 h-7 rounded-full bg-white/10"><Plus size={12} className="mx-auto" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-6 bronze-hairline space-y-3">
                    <div className="flex justify-between">
                      <span className="text-white/60">Total</span>
                      <span className="font-display text-2xl font-bold text-bronze">{formatPrice(totalAmount)}</span>
                    </div>
                    <button onClick={placeOrder} className="w-full py-4 rounded-full bg-bronze text-[var(--dark)] font-medium flex items-center justify-center gap-2">
                      <Send size={16} /> Envoyer ma commande
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* STEP 3 — CONFIRMED */}
      {step === "confirmed" && (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative z-10 max-w-md mx-auto px-6 pt-16 text-center">
          <div className="relative inline-block mb-8">
            <div className="w-28 h-28 rounded-full bg-bronze flex items-center justify-center animate-pulse-glow">
              <Check size={48} className="text-[var(--dark)]" strokeWidth={3} />
            </div>
          </div>
          <h2 className="font-display text-4xl mb-3">Commande reçue</h2>
          <p className="text-white/70 mb-2">Notre équipe arrive bientôt à votre table.</p>
          <p className="text-bronze font-display text-xl mb-10">Temps d'attente : 15–20 minutes</p>
          <button onClick={() => setStep("menu")} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bronze-border text-bronze">
            <ArrowLeft size={16} /> Commander autre chose
          </button>
        </motion.div>
      )}
    </div>
  );
}
