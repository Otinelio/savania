import { createFileRoute } from "@tanstack/react-router";
import { useOrders } from "@/store/ordersStore";
import { MENU_ITEMS } from "@/data/menuItems";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from "recharts";

export const Route = createFileRoute("/admin/stats")({ component: AdminStats });

const COLORS = ["#1D6A57", "#3E8A73", "#B08D57", "#0E2D26", "#6B7B72", "#D9D2C3"];

function AdminStats() {
  const orders = useOrders((s) => s.orders);

  // Daily revenue (last 7 days)
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    return d;
  });
  const dailyRevenue = days.map((d) => ({
    day: d.toLocaleDateString("fr-FR", { weekday: "short" }),
    revenue: orders
      .filter((o) => new Date(o.timestamp).toDateString() === d.toDateString())
      .reduce((a, o) => a + o.totalPrice, 0),
  }));

  // Top items
  const itemCounts: Record<string, number> = {};
  orders.forEach((o) => o.items.forEach((i) => { itemCounts[i.name] = (itemCounts[i.name] || 0) + i.qty; }));
  const topItems = Object.entries(itemCounts).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([name, qty]) => ({ name, qty }));

  // Categories
  const catCounts: Record<string, number> = {};
  orders.forEach((o) => o.items.forEach((i) => {
    const item = MENU_ITEMS.find((m) => m.id === i.id);
    if (item) catCounts[item.category] = (catCounts[item.category] || 0) + i.qty;
  }));
  const catData = Object.entries(catCounts).map(([name, value]) => ({ name, value }));

  return (
    <div>
      <div className="font-accent text-xs text-bronze mb-2">DATA</div>
      <h1 className="font-display text-5xl mb-8">Statistiques</h1>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h3 className="font-display text-xl mb-4">Revenus cette semaine</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={dailyRevenue}>
                <XAxis dataKey="day" stroke="#6B7B72" />
                <YAxis stroke="#6B7B72" />
                <Tooltip contentStyle={{ background: "#0E2D26", border: "1px solid #B08D57" }} />
                <Line type="monotone" dataKey="revenue" stroke="#B08D57" strokeWidth={3} dot={{ fill: "#B08D57" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h3 className="font-display text-xl mb-4">Top 10 produits</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={topItems}>
                <XAxis dataKey="name" stroke="#6B7B72" tick={false} />
                <YAxis stroke="#6B7B72" />
                <Tooltip contentStyle={{ background: "#0E2D26", border: "1px solid #B08D57" }} />
                <Bar dataKey="qty" fill="#1D6A57" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 lg:col-span-2">
          <h3 className="font-display text-xl mb-4">Répartition par catégorie</h3>
          <div className="h-72">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={catData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={110} paddingAngle={3}>
                  {catData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
