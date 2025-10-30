import { useEffect, useState } from "react";

function App() {
  const [companies, setCompanies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");
  const [sort, setSort] = useState("");

  const [page, setPage] = useState(1);
  const perPage = 5;

  useEffect(() => {
    fetch("http://localhost:5000/companies")
      .then((res) => res.json())
      .then((data) => {
        setCompanies(data);
        setFiltered(data);
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let data = [...companies];

    // Search filter
    if (search) {
      data = data.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Dropdown filters
    if (location) {
      data = data.filter((c) => c.location === location);
    }
    if (industry) {
      data = data.filter((c) => c.industry === industry);
    }

    // Sorting
    if (sort === "asc") data.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "desc") data.sort((a, b) => b.name.localeCompare(a.name));

    setFiltered(data);
    setPage(1); // reset pagination when filters change
  }, [search, location, industry, sort, companies]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">Error loading data.</p>;

  // Pagination
  const totalPages = Math.ceil(filtered.length / perPage);
  const startIndex = (page - 1) * perPage;
  const paginatedData = filtered.slice(startIndex, startIndex + perPage);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6">Company Directory</h1>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 justify-between">
        <input
          type="text"
          placeholder="🔍 Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-full md:w-1/3"
        />

        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border p-2 rounded w-full md:w-1/4"
        >
          <option value="">All Locations</option>
          {[...new Set(companies.map((c) => c.location))].map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>

        <select
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          className="border p-2 rounded w-full md:w-1/4"
        >
          <option value="">All Industries</option>
          {[...new Set(companies.map((c) => c.industry))].map((ind) => (
            <option key={ind} value={ind}>{ind}</option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border p-2 rounded w-full md:w-1/4"
        >
          <option value="">Sort by</option>
          <option value="asc">Name (A–Z)</option>
          <option value="desc">Name (Z–A)</option>
        </select>
      </div>

      {/* Company Cards */}
      {paginatedData.length === 0 ? (
        <p className="text-center text-gray-500">No companies found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedData.map((company) => (
            <div
              key={company.id}
              className="border rounded-xl p-4 shadow hover:shadow-lg transition bg-white"
            >
              <h2 className="text-xl font-semibold text-blue-600">{company.name}</h2>
              <p className="text-gray-700 mt-1">📍 {company.location}</p>
              <p className="text-gray-700">🏢 {company.industry}</p>
            </div>
          ))}
        </div>
      )}

      {/* Pagination Buttons */}
      <div className="flex justify-center items-center gap-4 mt-8">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
