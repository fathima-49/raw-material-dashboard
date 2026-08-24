import React from "react";
import { Menu, CalendarDays, ChevronDown, Bell, Maximize2 } from "lucide-react";
import { dashboardDate, alertCount } from "../data/rawMaterialData.js";

export default function Header() {
  return (
    <header className="app-header">
      <div className="app-header-left">
        <button className="icon-btn plain">
          <Menu size={20} />
        </button>
        <div>
          <h1>Raw Materials Dashboard</h1>
          <p className="app-header-sub">Overview of Raw Materials inventory and status</p>
        </div>
      </div>

      <div className="app-header-right">
        <button className="date-picker-btn">
          <CalendarDays size={16} />
          <span>{dashboardDate}</span>
          <ChevronDown size={14} />
        </button>

        <button className="icon-btn">
          <Bell size={19} />
          {alertCount > 0 && <span className="icon-btn-badge">{alertCount}</span>}
        </button>

        <button className="icon-btn plain">
          <Maximize2 size={18} />
        </button>
      </div>
    </header>
  );
}