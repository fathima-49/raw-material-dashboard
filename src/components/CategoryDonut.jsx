import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { categoryData, categoryTotal } from "../data/rawMaterialData.js";

export default function CategoryDonut() {
  return (
    <div className="panel">
      <div className="panel-header">
        <h3>Raw Materials Value by Category</h3>
      </div>

      <div className="donut-row">
        <ResponsiveContainer width={150} height={150}>
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="pct"
              nameKey="name"
              innerRadius={45}
              outerRadius={70}
              paddingAngle={2}
            >
              {categoryData.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        <ul className="donut-legend">
          {categoryData.map((entry) => (
            <li key={entry.name}>
              <span className="legend-dot" style={{ background: entry.color }} />
              <span className="legend-name">{entry.name}</span>
              <span className="legend-value">{entry.value}</span>
              <span className="legend-pct">{entry.pct}%</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="donut-total-row">
        <span>Total</span>
        <span>{categoryTotal.value}</span>
        <span>{categoryTotal.pct}%</span>
      </div>
    </div>
  );
}