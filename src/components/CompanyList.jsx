import React, { useContext, useMemo } from "react";
import { FilterContext } from "../App";
import CompanyCard from "./CompanyCard";
import Pagination from "./Pagination";

function applyFilters(list, { query, location, industry, sort }) {
  let res = [...list];
  if (query?.trim()) {
    const q = query.trim().toLowerCase();
    res = res.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        (c.description || "").toLowerCase().includes(q)
    );
  }
  if (location && location !== "All")
    res = res.filter((c) => c.location === location);
  if (industry && industry !== "All")
    res = res.filter((c) => c.industry === industry);

  if (sort === "name-asc") res.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "name-desc") res.sort((a, b) => b.name.localeCompare(a.name));
  if (sort === "founded-asc") res.sort((a, b) => a.founded - b.founded);
  if (sort === "founded-desc") res.sort((a, b) => b.founded - a.founded);

  return res;
}

export default function CompanyList({ companies, loading, error }) {
  const { filters, setFilters } = useContext(FilterContext);
  const { page, perPage, view } = filters;

  const filtered = useMemo(
    () => applyFilters(companies, filters),
    [companies, filters]
  );

  // pagination
  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const setPage = (p) => setFilters((prev) => ({ ...prev, page: p }));

  if (loading)
    return (
      <div className="p-6 text-center">
        Loading companies <span className="loading-dots" />
      </div>
    );
  if (error)
    return <div className="p-6 text-center text-red-600">Error: {error}</div>;
  if (!companies.length)
    return <div className="p-6 text-center">No data available.</div>;

  return (
    <>
      <div className="flex justify-between items-center">
        <div className="text-sm text-slate-600">
          Showing <strong>{paginated.length}</strong> of{" "}
          <strong>{total}</strong> companies
        </div>
        <div className="text-sm text-slate-500">
          Page {page} / {pages}
        </div>
      </div>

      {view === "table" ? (
        <div className="overflow-x-auto mt-6 rounded-xl shadow-sm border border-slate-200">
          <table className="min-w-full bg-white border-collapse">
            <thead className="bg-gradient-to-r from-slate-50 to-slate-100 text-left text-sm uppercase tracking-wide text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Industry</th>
                <th className="px-4 py-3 font-semibold">Location</th>
                <th className="px-4 py-3 font-semibold">Size</th>
                <th className="px-4 py-3 font-semibold">Founded</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {paginated.map((c, index) => (
                <tr
                  key={c.id}
                  className={`transition-all duration-200 hover:bg-slate-50 hover:shadow-sm cursor-pointer ${
                    index % 2 === 0 ? "bg-white" : "bg-slate-50/30"
                  }`}
                >
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-800">{c.name}</div>
                    <a
                      href={c.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-blue-500 hover:text-blue-700 transition"
                    >
                      {c.website.replace("https://", "").replace("http://", "")}
                    </a>
                  </td>

                  <td className="px-4 py-3 text-sm text-slate-700">
                    {c.industry}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-700">
                    {c.location}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-700">{c.size}</td>

                  <td className="px-4 py-3 text-sm text-slate-500 font-medium">
                    {c.founded}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {paginated.map((c) => (
            <CompanyCard key={c.id} company={c} />
          ))}
        </div>
      )}

      <div className="mt-4">
        <Pagination page={page} pages={pages} onPageChange={setPage} />
      </div>
    </>
  );
}
