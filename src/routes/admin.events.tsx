import { createFileRoute } from "@tanstack/react-router";
import { EVENTS } from "@/data/events";
import { formatPrice } from "@/lib/whatsapp";

export const Route = createFileRoute("/admin/events")({ component: AdminEvents });

function AdminEvents() {
  return (
    <div>
      <div className="font-accent text-xs text-bronze mb-2">AGENDA</div>
      <h1 className="font-display text-5xl mb-8">Événements</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {EVENTS.map((e) => (
          <div key={e.id} className="bg-white/5 border border-white/10 rounded-2xl p-5 flex gap-4">
            <img src={e.image} alt={e.name} className="w-32 h-32 rounded-xl object-cover" />
            <div className="flex-1">
              <div className="text-bronze text-xs">{e.type}</div>
              <h3 className="font-display text-xl">{e.name}</h3>
              <p className="text-white/60 text-sm mt-1">{e.date} · {e.time}</p>
              <p className="font-display text-bronze font-bold mt-2">{formatPrice(e.price)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
