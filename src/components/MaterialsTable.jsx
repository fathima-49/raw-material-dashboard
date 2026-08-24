import React, { useState } from "react";
import { MoreHorizontal, ChevronLeft, ChevronRight } from "lucide-react";
import { materialsTable, materialsTableTotalEntries } from "../data/rawMaterialData.js";

function StatusBadge({ status }) {
  const map = {
    Normal: "badge-normal",
    "Low Stock": "badge-low",
    Stockout: "badge-stockout",
  };
  return <span className={`badge ${map[status]}`}>{status}</span>;
}

export default function MaterialsTable() {
  const [page, setPage] = useState(1);
  const totalPages = 4;

  return (
    <div className="panel">
      <div className="panel-header row">
        <h3>Top Raw Materials by Inventory Value</h3>
        <button className="view-all-btn">View All</button>
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>Material Code</th>
              <th>Material Name</th>
              <th>Unit</th>
              <th>Current Stock</th>
              <th>Stock Value</th>
              <th>Stock Status</th>
              <th>Days of Stock</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {materialsTable.map((row) => (
              <tr key={row.code}>
                <td className="mono">{row.code}</td>
                <td>{row.name}</td>
                <td>{row.unit}</td>
                <td>{row.stock}</td>
                <td>{row.value}</td>
                <td><StatusBadge status={row.status} /></td>
                <td>{row.days}</td>
                <td><button className="row-action"><MoreHorizontal size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-pagination split">
        <span className="pagination-summary">
          Showing 1 to {materialsTable.length} of {materialsTableTotalEntries} entries
        </span>
        <div className="pagination-pages">
          <button className="page-arrow" disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
            <ChevronLeft size={15} />
          </button>
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              className={`page-num ${page === n ? "active" : ""}`}
              onClick={() => setPage(n)}
            >
              {n}
            </button>
          ))}
          <button className="page-arrow" disabled={page === totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>
            <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}