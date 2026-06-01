import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence } from "framer-motion";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { LoadingScreen } from "@/components/LoadingScreen";

const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&family=DM+Sans:wght@300;400;500;600;700&family=Italiana&display=swap";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-savania-dark px-4">
      <div className="max-w-md text-center text-white">
        <h1 className="font-display text-8xl text-bronze">404</h1>
        <h2 className="mt-4 font-display text-3xl">Page introuvable</h2>
        <p className="mt-2 text-sm text-white/60">Cette page n'existe pas ou a été déplacée.</p>
        <Link to="/" className="mt-6 inline-block px-6 py-3 rounded-full bg-bronze text-[var(--dark)]">Retour à l'accueil</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-savania-bg px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl">Une erreur est survenue</h1>
        <p className="mt-2 text-sm text-muted-soft">Veuillez réessayer.</p>
        <button onClick={() => { router.invalidate(); reset(); }} className="mt-6 px-6 py-3 rounded-full bg-[var(--primary)] text-white">Réessayer</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SAVANIA Lomé — Restaurant, Rooftop, Piscine & Loisirs Premium" },
      { name: "description", content: "SAVANIA — L'évasion au cœur de Lomé. Restaurant, rooftop, piscine, gym, bar & événements premium." },
      { name: "theme-color", content: "#1D6A57" },
      { property: "og:title", content: "SAVANIA Lomé" },
      { property: "og:description", content: "L'évasion au cœur de Lomé." },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: FONTS_URL },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function useInitialBootLoader() {
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const finish = () => setBooting(false);
    const timer = window.setTimeout(finish, 900);
    if (document.readyState === "complete") return () => window.clearTimeout(timer);
    window.addEventListener("load", finish, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", finish);
    };
  }, []);

  return booting;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isStandalone = pathname.startsWith("/table/") || pathname.startsWith("/reception") || pathname.startsWith("/admin");
  const booting = useInitialBootLoader();

  if (booting) {
    return <LoadingScreen variant="fullscreen" />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      {!isStandalone && <Navbar />}
      <AnimatePresence mode="wait">
        <Outlet />
      </AnimatePresence>
      {!isStandalone && <Footer />}
      {!isStandalone && <CartDrawer />}
      <Toaster position="top-right" richColors />
    </QueryClientProvider>
  );
}
