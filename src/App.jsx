import React from "react";
import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import HeroKpiCard from "./components/HeroKpiCard.jsx";
import StatCard from "./components/StatCard.jsx";
import MaterialsTable from "./components/MaterialsTable.jsx";
import TrendChart from "./components/TrendChart.jsx";
import CategoryDonut from "./components/CategoryDonut.jsx";
import Alerts from "./components/Alerts.jsx";
import { heroKpis, statRow2, statRow3 } from "./data/rawMaterialData.js";
import "./App.css";

export default function App() {
  return (
    <div className="app-shell">
      <Sidebar />

      <main className="app-main">
        <Header />

        <section className="hero-kpi-grid">
          {heroKpis.map((kpi) => (
            <HeroKpiCard key={kpi.id} {...kpi} />
          ))}
        </section>

        <section className="stat-grid stat-grid-6">
          {statRow2.map((s) => (
            <StatCard key={s.id} {...s} />
          ))}
        </section>

        <section className="stat-grid stat-grid-5">
          {statRow3.map((s) => (
            <StatCard key={s.id} {...s} />
          ))}
        </section>

        <section className="main-content-grid">
          <MaterialsTable />
          <div className="side-column">
            <TrendChart />
            <CategoryDonut />
          </div>
        </section>

        <Alerts />
      </main>
    </div>
  );
}