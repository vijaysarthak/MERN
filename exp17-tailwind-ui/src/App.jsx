import { useState } from "react";
import StatCard from "./components/StatCard";
import ProjectTable from "./components/ProjectTable";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <header className="bg-slate-900 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#" className="text-xl font-bold tracking-tight">Campus<span className="text-cyan-400">Board</span></a>
          <button className="rounded-lg border border-slate-600 px-3 py-2 text-sm md:hidden"
            aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? "Close" : "Menu"}
          </button>
          <nav className={`${menuOpen ? "block" : "hidden"} absolute left-0 right-0 top-16 z-10 bg-slate-900 p-4 md:static md:block md:p-0`}>
            <div className="flex flex-col gap-4 md:flex-row">
              <a className="hover:text-cyan-300 focus:outline-2 focus:outline-cyan-300" href="#overview">Overview</a>
              <a className="hover:text-cyan-300 focus:outline-2 focus:outline-cyan-300" href="#projects">Projects</a>
            </div>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
        <section id="overview" className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-cyan-700">Academic workspace</p>
          <h1 className="mt-2 text-2xl font-bold sm:text-3xl lg:text-4xl">Project Overview</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Monitor project activity, team progress, and delivery status.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Active Projects" value="24" change="+8.2%" accent="bg-emerald-50 text-emerald-700" />
          <StatCard label="Teams" value="12" change="+2 this month" accent="bg-blue-50 text-blue-700" />
          <StatCard label="In Review" value="06" change="Needs action" accent="bg-amber-50 text-amber-700" />
          <StatCard label="Completed" value="18" change="+4.5%" accent="bg-violet-50 text-violet-700" />
        </section>

        <section id="projects" className="mt-8">
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div><h2 className="text-xl font-bold">Recent Projects</h2>
              <p className="mt-1 text-sm text-slate-500">A responsive table with horizontal overflow on small screens.</p></div>
            <button className="rounded-lg bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-cyan-800 focus:outline-2 focus:outline-offset-2 focus:outline-cyan-700">
              Export Report
            </button>
          </div>
          <ProjectTable />
        </section>
      </main>
    </div>
  );
}
