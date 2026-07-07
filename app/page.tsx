import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import DashboardCards from "@/components/DashboardCards";
import StockTable from "@/components/StockTable";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex">
      <Sidebar />

      <section className="flex-1 p-10">
        <Header />

        <SearchBar />

        <DashboardCards />

        <StockTable />
      </section>
    </main>
  );
}