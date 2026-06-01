import { motion } from "framer-motion";

type LoadingScreenProps = {
  /** Plein écran fixe (démarrage app) vs overlay route */
  variant?: "fullscreen" | "route";
};

export function LoadingScreen({ variant = "route" }: LoadingScreenProps) {
  const isFullscreen = variant === "fullscreen";

  return (
    <div
      className={
        isFullscreen
          ? "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-savania-dark ambient-glow"
          : "flex min-h-[50vh] flex-col items-center justify-center bg-savania-bg py-24"
      }
      role="status"
      aria-live="polite"
      aria-label="Chargement"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="flex flex-col items-center gap-6"
      >
        <h1
          className={`font-display text-5xl font-bold tracking-tight md:text-6xl ${
            isFullscreen ? "text-bronze" : "text-[var(--primary)]"
          }`}
        >
          SAVANIA
        </h1>
        <p
          className={`font-accent text-xs tracking-[0.35em] ${
            isFullscreen ? "text-white/50" : "text-muted-soft"
          }`}
        >
          Lomé
        </p>

        <div className="relative mt-4 h-1 w-32 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className={`absolute inset-y-0 left-0 w-1/2 rounded-full ${
              isFullscreen ? "bg-bronze" : "bg-[var(--primary)]"
            }`}
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <p className={`text-sm ${isFullscreen ? "text-white/40" : "text-muted-soft"}`}>
          Chargement…
        </p>
      </motion.div>
    </div>
  );
}
