const cards = [
  {
    title: "Halka Arz",
    value: "68",
    color: "text-white",
  },
  {
    title: "Tavan Serisi",
    value: "12",
    color: "text-green-400",
  },
  {
    title: "Riskli",
    value: "3",
    color: "text-red-400",
  },
  {
    title: "AI Güç",
    value: "91",
    color: "text-cyan-400",
  },
];

export default function DashboardCards() {
  return (
    <div className="grid grid-cols-4 gap-6 mt-8">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-slate-900 rounded-2xl p-6"
        >
          <p className="text-slate-400">{card.title}</p>

          <h2 className={`text-4xl font-bold mt-4 ${card.color}`}>
            {card.value}
          </h2>
        </div>
      ))}
    </div>
  );
}