import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const SearchResults = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("q");

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/recipe/search?q=${encodeURIComponent(query)}&page=${pagination.page}&limit=${pagination.limit}`);
        const data = await response.json();
        if (data.status === "Success") {
          setResults(data.data);
          setPagination((prev) => ({ ...prev, total: data.pagination.total }));
        } else {
          setError(data.message);
        }
      } catch (err) {
        setError("Failed to fetch results");
      }
      setLoading(false);
    };
    if (query) fetchResults();
  }, [query, pagination.page]);

  const handlePageChange = (newPage) => {
    setPagination((prev) => ({ ...prev, page: newPage }));
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Search Results for "{query}"</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {results.length === 0 && !loading && !error && <p>No recipes found.</p>}
      <ul className="mt-4 space-y-4">
        {results.map((recipe) => (
          <li key={recipe._id} className="p-4 bg-white rounded-lg shadow">
            <h2 className="text-xl font-semibold">{recipe.title}</h2>
            {recipe.image && <img src={recipe.image} alt={recipe.title} className="w-32 h-32 object-cover mt-2" />}
            <p>{recipe.description}</p>
          </li>
        ))}
      </ul>
      {pagination.total > pagination.limit && (
        <div className="mt-4 flex justify-center gap-2">
          <button
            onClick={() => handlePageChange(pagination.page - 1)}
            disabled={pagination.page === 1}
            className="px-4 py-2 bg-yellow-500 text-white rounded disabled:opacity-50"
          >
            Previous
          </button>
          <span>Page {pagination.page} of {Math.ceil(pagination.total / pagination.limit)}</span>
          <button
            onClick={() => handlePageChange(pagination.page + 1)}
            disabled={pagination.page * pagination.limit >= pagination.total}
            className="px-4 py-2 bg-yellow-500 text-white rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchResults;