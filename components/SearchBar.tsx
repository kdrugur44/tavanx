export default function SearchBar() {
  return (
    <input
      type="text"
      placeholder="Hisse kodu ara..."
      className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-cyan-400"
    />
  );
}