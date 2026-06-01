import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/store/cartStore";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/experiences", label: "Expériences" },
  { to: "/events", label: "Événements" },
  { to: "/gallery", label: "Galerie" },
  { to: "/about", label: "À Propos" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const count = useCart((s) => s.lines.reduce((a, l) => a + l.qty, 0));
  const openCart = useCart((s) => s.open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-savania-dark/90 backdrop-blur-xl py-3 shadow-elegant" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="font-display text-3xl font-bold tracking-tight text-bronze">
            SAVANIA
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => {
              const active = pathname === l.to;
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`text-sm tracking-wide transition-colors relative pb-1 ${
                    active ? "text-bronze" : "text-white/90 hover:text-bronze"
                  }`}
                >
                  {l.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-bronze" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={openCart}
              className="relative p-2 text-white hover:text-bronze transition-colors"
              aria-label="Panier"
            >
              <ShoppingBag size={22} />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-bronze text-[10px] text-[var(--dark)] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                  {count}
                </span>
              )}
            </button>
            <Link
              to="/reserve"
              className="hidden sm:inline-flex items-center px-5 py-2 text-sm rounded-full bronze-border text-bronze hover:bg-bronze hover:text-[var(--dark)] transition-all tracking-wide"
            >
              Réserver
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 text-white"
              aria-label="Menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-[var(--dark)] flex flex-col animate-in fade-in">
          <div className="flex items-center justify-between px-6 py-5">
            <span className="font-display text-2xl font-bold text-bronze">SAVANIA</span>
            <button onClick={() => setMobileOpen(false)} className="text-white p-2">
              <X size={26} />
            </button>
          </div>
          <nav className="flex-1 flex flex-col items-center justify-center gap-6">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="font-display text-4xl text-white hover:text-bronze">
                {l.label}
              </Link>
            ))}
            <Link
              to="/reserve"
              className="mt-6 px-8 py-3 rounded-full bg-bronze text-[var(--dark)] font-medium tracking-wide"
            >
              Réserver une table
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
