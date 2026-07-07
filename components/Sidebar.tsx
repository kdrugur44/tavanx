export default function Sidebar() {
  const menuItems = [
    "🏠 Dashboard",
    "📈 Halka Arzlar",
    "🤖 AI Analiz",
    "⭐ Favoriler",
    "🔔 Alarm Merkezi",
    "⚙️ Ayarlar",
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-900 border-r border-slate-800 p-6">
      <h1 className="text-3xl font-bold text-cyan-400">
        📈 TavanX
      </h1>

      <p className="text-slate-400 text-sm mt-2">
        AI Destekli Halka Arz Platformu
      </p>

      <nav className="mt-10 space-y-3">
        {menuItems.map((item) => (
          <button
            key={item}
            className="w-full rounded-lg px-4 py-3 text-left hover:bg-slate-800 transition"
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}