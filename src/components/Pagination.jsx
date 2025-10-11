import React from "react";

export default function Pagination({ page, pages, onPageChange }) {
  if (pages <= 1) return null;

  const prev = () => onPageChange(Math.max(1, page - 1));
  const next = () => onPageChange(Math.min(pages, page + 1));

  // generate small page window
  const windowSize = 5;
  let start = Math.max(1, page - Math.floor(windowSize / 2));
  let end = start + windowSize - 1;
  if (end > pages) {
    end = pages;
    start = Math.max(1, end - windowSize + 1);
  }
  const pagesArr = [];
  for (let i = start; i <= end; i++) pagesArr.push(i);

  return (
    <nav className="flex items-center gap-2 justify-center">
      <button
        onClick={prev}
        className="px-3 py-1 border rounded text-sm"
        disabled={page === 1}
      >
        Prev
      </button>

      {start > 1 && (
        <>
          <button
            onClick={() => onPageChange(1)}
            className="px-3 py-1 border rounded text-sm"
          >
            1
          </button>
          {start > 2 && <span className="px-2">…</span>}
        </>
      )}

      {pagesArr.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`px-3 py-1 rounded text-sm ${
            p === page ? "bg-slate-800 text-white" : "border bg-white"
          }`}
        >
          {p}
        </button>
      ))}

      {end < pages && (
        <>
          {end < pages - 1 && <span className="px-2">…</span>}
          <button
            onClick={() => onPageChange(pages)}
            className="px-3 py-1 border rounded text-sm"
          >
            {pages}
          </button>
        </>
      )}

      <button
        onClick={next}
        className="px-3 py-1 border rounded text-sm"
        disabled={page === pages}
      >
        Next
      </button>
    </nav>
  );
}
