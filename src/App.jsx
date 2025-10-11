import { useEffect, useState, createContext } from "react";
import CompanyList from "./components/CompanyList";
import Filters from "./components/Filters";
import companiesData from "./data/companies.json";

export const FilterContext = createContext();

export default function App() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter & UI state
  const [filters, setFilters] = useState({
    query: "",
    location: "All",
    industry: "All",
    sort: "name-asc",
    view: "table",
    page: 1,
    perPage: 6,
  });

  // Simulate fetching static data with a small delay
  useEffect(() => {
    setLoading(true);
    setError(null);
    const t = setTimeout(() => {
      try {
        setCompanies(companiesData);
        setLoading(false);
      } catch (err) {
        setError("Failed to load companies.");
        setLoading(false);
      }
    }, 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <FilterContext.Provider value={{ filters, setFilters }}>
      <div className="min-h-screen bg-slate-50 p-4 md:p-8">
        <header className="max-w-6xl mx-auto mb-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-3">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
                Companies Directory
              </h1>
              <p className="text-sm md:text-base text-slate-600 mt-1">
                Discover, filter, and explore innovative companies.
              </p>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto">
          <div className="bg-white shadow-sm rounded p-4">
            <Filters companies={companies} />
            <div className="mt-4">
              <CompanyList
                companies={companies}
                loading={loading}
                error={error}
              />
            </div>
          </div>
        </main>
      </div>
    </FilterContext.Provider>
  );
}
