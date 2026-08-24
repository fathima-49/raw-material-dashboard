import React from "react";
import * as Icons from "lucide-react";
import { Bell } from "lucide-react";
import { alertsData } from "../data/rawMaterialData.js";

export default function Alerts() {
  return (
    <div className="panel">
      <div className="panel-header">
        <h3><Bell size={16} className="panel-title-icon" /> Raw Materials Alerts</h3>
      </div>

      <div className="alerts-row">
        {alertsData.map((alert) => {
          const IconComp = Icons[alert.icon] || Icons.Bell;
          return (
            <div key={alert.id} className="alert-tile-v2">
              <div className={`alert-icon-v2 icon-${alert.type}`}>
                <IconComp size={20} />
              </div>
              <p className="alert-title-v2">{alert.title}</p>
              <p className="alert-sub-v2">{alert.subtitle}</p>
              <a className="alert-link" href="#!">View Details</a>
            </div>
          );
        })}
      </div>
    </div>
  );
}