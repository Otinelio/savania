import { useEffect, useRef, useState } from "react";

export function PinGate({
  expected,
  label,
  children,
}: {
  expected: string;
  label: string;
  children: React.ReactNode;
}) {
  const [digits, setDigits] = useState(["", "", "", ""]);
  const [error, setError] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (sessionStorage.getItem(`pin_${expected}`) === "1") setUnlocked(true);
  }, [expected]);

  const handleChange = (i: number, v: string) => {
    const c = v.slice(-1).replace(/\D/g, "");
    const next = [...digits];
    next[i] = c;
    setDigits(next);
    if (c && i < 3) refs.current[i + 1]?.focus();
    if (next.every((d) => d) && next.join("") === expected) {
      sessionStorage.setItem(`pin_${expected}`, "1");
      setUnlocked(true);
    } else if (next.every((d) => d)) {
      setError(true);
      setTimeout(() => { setError(false); setDigits(["", "", "", ""]); refs.current[0]?.focus(); }, 600);
    }
  };

  if (unlocked) return <>{children}</>;

  return (
    <div className="min-h-screen bg-savania-dark flex items-center justify-center px-6">
      <div className={`w-full max-w-md bg-white/5 backdrop-blur-md bronze-border rounded-3xl p-10 text-center ${error ? "animate-shake" : ""}`}>
        <div className="font-display text-3xl text-bronze mb-1">SAVANIA</div>
        <div className="font-accent text-xs text-white/60 mb-8">{label}</div>
        <div className="flex justify-center gap-3 mb-4">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => { refs.current[i] = el; }}
              value={d}
              onChange={(e) => handleChange(i, e.target.value)}
              maxLength={1}
              type="password"
              inputMode="numeric"
              className="w-14 h-16 text-center text-2xl font-display bg-transparent border-2 border-white/20 rounded-2xl text-white focus:border-bronze outline-none"
            />
          ))}
        </div>
        {error && <p className="text-[var(--destructive)] text-sm">Code incorrect</p>}
        <p className="text-white/40 text-xs mt-6">Accès restreint au personnel autorisé</p>
      </div>
    </div>
  );
}
