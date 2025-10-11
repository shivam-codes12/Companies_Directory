import React, { useContext, useMemo } from "react";
import { FilterContext } from "../App";

export default function Filters({ companies }) {
  const { filters, setFilters } = useContext(FilterContext);

  const locations = useMemo(() => {
    const s = new Set();
    companies.forEach((c) => s.add(c.location));
    return ["All", ...Array.from(s).sort()];
  }, [companies]);

  const industries = useMemo(() => {
    const s = new Set();
    companies.forEach((c) => s.add(c.industry));
    return ["All", ...Array.from(s).sort()];
  }, [companies]);

  const update = (patch) => {
    setFilters((prev) => ({ ...prev, ...patch, page: 1 }));
  };

  return (
    <div className="grid gap-3 md:grid-cols-3 items-end">
      <div>
        <label className="text-sm text-slate-700 block mb-1">
          Search by name
        </label>
        <input
          value={filters.query}
          onChange={(e) => update({ query: e.target.value })}
          placeholder="Search company..."
          className="w-full border rounded p-2 text-sm focus:outline-none focus:ring"
        />
      </div>

      <div>
        <label className="text-sm text-slate-700 block mb-1">Location</label>
        <select
          value={filters.location}
          onChange={(e) => update({ location: e.target.value })}
          className="w-full border rounded p-2 text-sm"
        >
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm text-slate-700 block mb-1">Industry</label>
        <select
          value={filters.industry}
          onChange={(e) => update({ industry: e.target.value })}
          className="w-full border rounded p-2 text-sm"
        >
          {industries.map((ind) => (
            <option key={ind} value={ind}>
              {ind}
            </option>
          ))}
        </select>
      </div>

      <div className="md:col-span-1">
        <label className="text-sm text-slate-700 block mb-1">Sort</label>
        <select
          value={filters.sort}
          onChange={(e) => update({ sort: e.target.value })}
          className="w-full border rounded p-2 text-sm"
        >
          <option value="name-asc">Name (A → Z)</option>
          <option value="name-desc">Name (Z → A)</option>
          <option value="founded-asc">Founded (Old → New)</option>
          <option value="founded-desc">Founded (New → Old)</option>
        </select>
      </div>

      <div className="flex gap-2 items-center">
        <div>
          <label className="text-sm text-slate-700 block mb-1">View</label>
          <div className="flex items-center gap-2">
            <button
              onClick={() => update({ view: "table" })}
              className={`px-3 py-1 rounded text-sm ${
                filters.view === "table"
                  ? "bg-slate-800 text-white"
                  : "bg-white border"
              }`}
            >
              Table
            </button>
            <button
              onClick={() => update({ view: "card" })}
              className={`px-3 py-1 rounded text-sm ${
                filters.view === "card"
                  ? "bg-slate-800 text-white"
                  : "bg-white border"
              }`}
            >
              Card
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
