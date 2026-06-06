import { useState, useEffect, usec, useCallback } from "react";
import GameCard from "../components/shared/GameCard";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";
import Pagination from "../components/shared/Pagination";
import Loader from "../components/shared/Loader";
import ErrorState from "../components/shared/ErrorState";
import EmptyState from "../components/shared/EmptyState";
import { fetchGames, fetchGenres } from "../services/api";

export default function GamesListPage() {
  const [games, setGames] = useState([]);
  const [genres, setGenres] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  const loadGames = useCallback( async () => {
    setLoading(true);
    setError(null);
    try {
      const genreSlug = selectedGenre !== "All" ? selectedGenre.toLowerCase() : undefined;
      const data = await fetchGames({ page, search, genres: genreSlug });
      setGames(data.results);
      setTotalPages(Math.ceil(data.count / 8));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page, selectedGenre]);


  useEffect(() => {
      const loadGenres = async () => {
        try {
          const data = await fetchGenres();
          setGenres(["All", ...data.results.map((g) => g.name)]);
        } catch {
          setGenres(["All", "Action", "RPG", "Strategy", "Adventure"]);
        }
      };
    loadGenres();
  }, []);

  useEffect(() => {
    loadGames();
  }, [loadGames]);


  const handleSearch = (value) => {
    setSearch(value);
  };

  const handleSearchSubmit = (e) => {
    if (e.key === "Enter") {
      setPage(1);
      loadGames();
    }
  };

  const handleGenreSelect = (genre) => {
    setSelectedGenre(genre);
    setPage(1);
  };

  return (
    <div>
      <div className="px-20 pt-10 pb-8 flex items-center gap-4" onKeyDown={handleSearchSubmit}>
        <SearchBar value={search} onChange={handleSearch} />
        <GenreFilter genres={genres.slice(0, 6)} selected={selectedGenre} onSelect={handleGenreSelect} />
      </div>

      <div className="px-20 pb-10">
        {loading && <Loader />}
        {error && <ErrorState message={error} onRetry={loadGames} />}
        {!loading && !error && games.length === 0 && (
          <EmptyState message="No games match your search." />
        )}
        {!loading && !error && games.length > 0 && (
          <div className="grid grid-cols-4 gap-6">
            {games.map((game) => (
              <GameCard
                key={game.id}
                id={game.id}
                name={game.name}
                image={game.background_image}
                rating={game.rating}
                released={game.released}
              />
            ))}
          </div>
        )}
      </div>

      {!loading && !error && games.length > 0 && (
        <div className="pb-16">
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      )}
    </div>
  );
}
