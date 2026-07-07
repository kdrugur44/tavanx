export default function Header() {
  return (
    <header className="flex justify-between items-center mb-10">
      <div>
        <h1 className="text-4xl font-bold text-white">
          Hoş Geldin Kadir 👋
        </h1>

        <p className="text-slate-400 mt-2">
          AI Destekli Halka Arz Analiz Platformu
        </p>
      </div>

      <div className="bg-cyan-500 text-black px-6 py-3 rounded-xl font-bold">
        AI Score: 91
      </div>
    </header>
  );
}