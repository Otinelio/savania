import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import { toPng } from "html-to-image";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { Download, Printer, Plus, Minus, Package } from "lucide-react";

export const Route = createFileRoute("/admin/qr")({ component: AdminQR });

function AdminQR() {
  const [count, setCount] = useState(15);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tables = Array.from({ length: count }, (_, i) => i + 1);

  const baseUrl = typeof window !== "undefined" ? window.location.origin : "";

  const downloadOne = async (n: number) => {
    const el = cardRefs.current[n - 1];
    if (!el) return;
    const png = await toPng(el, { backgroundColor: "#F5F3EC", pixelRatio: 3 });
    const link = document.createElement("a");
    link.download = `savania-table-${n}.png`;
    link.href = png;
    link.click();
  };

  const downloadAll = async () => {
    const zip = new JSZip();
    for (const n of tables) {
      const el = cardRefs.current[n - 1];
      if (!el) continue;
      const data = await toPng(el, { backgroundColor: "#F5F3EC", pixelRatio: 3 });
      const base64 = data.split(",")[1];
      zip.file(`savania-table-${n}.png`, base64, { base64: true });
    }
    const blob = await zip.generateAsync({ type: "blob" });
    saveAs(blob, "savania-qr-codes.zip");
  };

  return (
    <div>
      <div className="font-accent text-xs text-bronze mb-2 no-print">QR CODES</div>
      <h1 className="font-display text-5xl mb-3 no-print">QR Codes des Tables</h1>
      <p className="text-white/60 mb-8 no-print">Téléchargez le QR code de chaque table à imprimer et placer en salle.</p>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-8 flex flex-wrap items-center gap-4 no-print">
        <div className="flex items-center gap-3">
          <Package size={16} className="text-bronze" />
          <span className="text-sm">Nombre de tables</span>
          <div className="flex items-center gap-2">
            <button onClick={() => setCount(Math.max(1, count - 1))} className="w-8 h-8 rounded-full bg-white/10"><Minus size={14} className="mx-auto" /></button>
            <span className="w-8 text-center font-display text-xl text-bronze">{count}</span>
            <button onClick={() => setCount(Math.min(50, count + 1))} className="w-8 h-8 rounded-full bg-white/10"><Plus size={14} className="mx-auto" /></button>
          </div>
        </div>
        <div className="flex-1" />
        <button onClick={downloadAll} className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-bronze text-[var(--dark)] text-sm font-medium">
          <Download size={16} /> Télécharger tous (ZIP)
        </button>
        <button onClick={() => window.print()} className="flex items-center gap-2 px-5 py-2.5 rounded-full bronze-border text-bronze text-sm">
          <Printer size={16} /> Imprimer tous
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {tables.map((n) => (
          <div key={n} className="flex flex-col">
            <div
              ref={(el) => { cardRefs.current[n - 1] = el; }}
              className="bg-[#F5F3EC] rounded-3xl p-6 text-center bronze-border"
            >
              <div className="font-display text-2xl font-bold text-bronze mb-3">Table {n}</div>
              <div className="flex justify-center mb-2 bg-white p-2 rounded-2xl">
                <QRCodeSVG
                  value={`${baseUrl}/table/${n}`}
                  size={180}
                  fgColor="#1D6A57"
                  bgColor="#FFFFFF"
                  level="H"
                  marginSize={2}
                />
              </div>
              <div className="text-[var(--dark)] text-xs mt-3 font-accent">SAVANIA · LOMÉ</div>
            </div>
            <div className="flex gap-2 mt-3 no-print">
              <button onClick={() => downloadOne(n)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full bg-white/5 hover:bg-white/10 text-xs">
                <Download size={12} /> PNG
              </button>
              <button onClick={() => window.print()} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full bg-white/5 hover:bg-white/10 text-xs">
                <Printer size={12} /> Imprimer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
