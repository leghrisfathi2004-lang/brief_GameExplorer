import { useState, useEffect, useCallback } from "react";
import CreatorCard from "../components/CreatorCard";
import Pagination from "../components/shared/Pagination";
import Loader from "../components/shared/Loader";
import ErrorState from "../components/shared/ErrorState";
import EmptyState from "../components/shared/EmptyState";
import { fetchCreators } from "../services/api";

export default function CreatorsListPage() {
  const [creators, setCreators] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

 const loadCreators = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCreators({ page });
      setCreators(data.results);
      setTotalPages(Math.ceil(data.count / 8));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    loadCreators();
  }, [loadCreators]);

  return (
    <div>
      <div className="px-20 pt-12 pb-10 flex flex-col gap-2">
        <h1 className="text-white text-4xl font-bold">Game Creators</h1>
        <p className="text-[#9CA3AF] text-base">
          Discover the talented people behind your favorite games
        </p>
      </div>

      <div className="px-20 pb-10">
        {loading && <Loader />}
        {error && <ErrorState message={error} onRetry={loadCreators} />}
        {!loading && !error && creators.length === 0 && (
          <EmptyState message="No creators found." />
        )}
        {!loading && !error && creators.length > 0 && (
          <div className="grid grid-cols-4 gap-6">
            {creators.map((creator) => (
              <CreatorCard
                key={creator.id}
                id={creator.id}
                name={creator.name}
                image={creator.image}
                gamesCount={creator.games_count}
              />
            ))}
          </div>
        )}
      </div>

      {!loading && !error && creators.length > 0 && (
        <div className="pb-16">
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      )}
    </div>
  );
}
