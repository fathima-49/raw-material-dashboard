import React from "react";
import { ChevronDown } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { trendData } from "../data/rawMaterialData.js";

export default function TrendChart() {
  return (
    <div className="panel">
      <div className="panel-header row">
        <h3>Raw Materials Inventory Value Trend (Last 6 Months)</h3>
        <button className="dropdown-btn">
          Value (Tk) <ChevronDown size={13} />
        </button>
      </div>

      <ResponsiveContainer width="100%" height={230}>
        <AreaChart data={trendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e8f0" vertical={false} />
          <XAxis dataKey="month" stroke="#6b7280" fontSize={10.5} interval={0} tick={{ dy: 4 }} />
          <YAxis
            stroke="#6b7280"
            fontSize={11}
            tickFormatter={(v) => `Tk ${v}Cr`}
            domain={[0, 100]}
          />
          <Tooltip formatter={(v) => [`Tk ${v} Cr`, "Value"]} />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#2563eb"
            fill="url(#trendFill)"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "#2563eb", strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}