const stocks = [
  { code: "BETAE", status: "🟢 Güçlü", score: 92 },
  { code: "TABGD", status: "🟢 Güçlü", score: 89 },
  { code: "KBORU", status: "🟡 İzlenmeli", score: 76 },
  { code: "CVKMD", status: "🔴 Riskli", score: 48 },
];

export default function StockTable() {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-white">
        Bugünün Analizleri
      </h2>

      <table className="w-full text-white">
        <thead>
          <tr className="text-slate-400 border-b border-slate-800">
            <th className="text-left pb-3">Hisse</th>
            <th className="text-left pb-3">Durum</th>
            <th className="text-left pb-3">AI Skoru</th>
          </tr>
        </thead>

        <tbody>
          {stocks.map((stock) => (
            <tr
              key={stock.code}
              className="border-b border-slate-800 h-14"
            >
              <td>{stock.code}</td>
              <td>{stock.status}</td>
              <td>{stock.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}