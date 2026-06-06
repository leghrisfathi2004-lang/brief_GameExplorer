import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import GameCard from "../components/shared/GameCard";
import LoaderCmp from "../components/shared/Loader";
import ErrorState from "../components/shared/ErrorState";
import { fetchTrendingGames } from "../services/api";

export default function LandingPage() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadGames = useCallback (async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTrendingGames();
      setGames(data.results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadGames();
  }, [loadGames]);

  return (
    <div>
      <section className="bg-[#101016] px-20 py-[100px] flex flex-col items-center gap-6">
        <h1 className="text-white text-[56px] font-bold text-center leading-[1.2]">
          Discover Your Next<br />Favorite Game
        </h1>
        <p className="text-[#9CA3AF] text-lg text-center leading-relaxed max-w-lg">
          Explore thousands of games, find trending titles,
          and discover the creators behind them.
        </p>
        <Link
          to="/games"
          className="px-8 py-[14px] bg-[#7C3AED] text-white font-semibold text-base rounded-xl hover:bg-[#6D28D9] transition-colors"
        >
          Browse Games
        </Link>
      </section>

      <section className="px-20 pt-[60px] pb-20">
        <h2 className="text-white text-[32px] font-bold mb-8">Trending Games</h2>

        {loading && <LoaderCmp />}
        {error && <ErrorState message={error} onRetry={loadGames} />}
        {!loading && !error && (
          <div className="grid grid-cols-3 gap-6">
            {games.map((g) => (
              <GameCard
                key={g.id}
                id={g.id}
                name={g.name}
                image={g.background_image}
                rating={g.rating}
                variant="featured"
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
