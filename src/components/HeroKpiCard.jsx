import React from "react";
import * as Icons from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

export default function HeroKpiCard({ label, value, change, changeColor, icon, iconColor, spark, sparkColor }) {
  const IconComp = Icons[icon] || Icons.Circle;
  const chartData = spark.map((v, i) => ({ i, v }));

  return (
    <div className="hero-kpi-card">
      <div className={`hero-kpi-icon icon-${iconColor}`}>
        <IconComp size={22} />
      </div>

      <div className="hero-kpi-body">
        <p className="hero-kpi-label">{label}</p>
        <h3 className="hero-kpi-value">{value}</h3>
        <p className={`hero-kpi-change ${changeColor}`}>
          <span className="arrow">&#8593;</span> {change} <span className="vs">vs last month</span>
        </p>
      </div>

      <div className="hero-kpi-spark">
        <ResponsiveContainer width="100%" height={44}>
          <LineChart data={chartData}>
            <Line type="monotone" dataKey="v" stroke={sparkColor} strokeWidth={2} dot={{ r: 2.5, fill: sparkColor }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}