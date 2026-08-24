import React from "react";
import * as Icons from "lucide-react";

export default function StatCard({ label, value, icon, iconColor }) {
  const IconComp = Icons[icon] || Icons.Circle;

  return (
    <div className="stat-card">
      <div className={`stat-icon icon-${iconColor}`}>
        <IconComp size={19} />
      </div>
      <div>
        <p className="stat-label">{label}</p>
        <h4 className="stat-value">{value}</h4>
      </div>
    </div>
  );
}