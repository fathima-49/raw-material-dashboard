import React from "react";
import * as Icons from "lucide-react";
import { ChevronDown, Syringe } from "lucide-react";
import { navItems, healthScore, companyName } from "../data/rawMaterialData.js";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="sidebar-logo-mark">
          <Syringe size={16} />
        </span>
        <span className="sidebar-logo-text">{companyName}</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = Icons[item.icon] || Icons.Circle;
          return (
            <div
              key={item.label}
              className={`sidebar-nav-item ${item.active ? "active" : ""}`}
            >
              <Icon size={17} />
              <span>{item.label}</span>
              {item.dropdown && <ChevronDown size={14} className="nav-chevron" />}
            </div>
          );
        })}
      </nav>

      <div className="sidebar-health-card">
        <div className="health-ring-wrap">
          <svg width="88" height="88" viewBox="0 0 88 88">
            {(() => {
              const r = 36;
              const c = 2 * Math.PI * r;
              const greenLen = c * 0.55;
              const blueLen = c * (healthScore / 100) - greenLen > 0 ? c * (healthScore / 100) - greenLen : c * 0.18;
              return (
                <>
                  <circle cx="44" cy="44" r={r} fill="none" stroke="#1c2c5c" strokeWidth="9" />
                  <circle
                    cx="44" cy="44" r={r} fill="none"
                    stroke="#22c55e" strokeWidth="9" strokeLinecap="round"
                    strokeDasharray={`${greenLen} ${c}`}
                    transform="rotate(-90 44 44)"
                  />
                  <circle
                    cx="44" cy="44" r={r} fill="none"
                    stroke="#2563eb" strokeWidth="9" strokeLinecap="round"
                    strokeDasharray={`${blueLen} ${c}`}
                    strokeDashoffset={-greenLen}
                    transform="rotate(-90 44 44)"
                  />
                </>
              );
            })()}
            <text x="44" y="50" textAnchor="middle" fontSize="20" fontWeight="700" fill="#ffffff">
              {healthScore}%
            </text>
          </svg>
        </div>
        <p className="sidebar-health-title">Raw Materials Health</p>
        <p className="sidebar-health-sub">Overall Raw Materials<br />Health Score</p>
        <span className="sidebar-health-badge">Good</span>
      </div>
    </aside>
  );
}