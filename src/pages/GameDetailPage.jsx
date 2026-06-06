import { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import RatingBadge from "../components/shared/RatingBadge";
import LoaderCmp from "../components/shared/Loader";
import ErrorState from "../components/shared/ErrorState";
import { fetchGameDetail } from "../services/api";

export default function GameDetailPage() {
  const { game_id } = useParams();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadGame = useCallback (async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchGameDetail(game_id);
      setGame(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  },[game_id]);

  useEffect(() => {
    loadGame();
  }, [loadGame]);

  if (loading) return <LoaderCmp />;
  if (error) return <ErrorState message={error} onRetry={loadGame} />;
  if (!game) return null;

  return (
    <div>
      {/* game name & Rate */}
      <div className="h-[400px] bg-[#232330] overflow-hidden">
        {game.background_image && (
          <img
            src={game.background_image}
            alt={game.name}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <div className="px-20 py-12 flex flex-col gap-7">
        <div className="flex items-center justify-between">
          <h1 className="text-white text-[40px] font-bold">{game.name}</h1>
          <RatingBadge rating={game.rating} variant="solid" size="lg" />
        </div>

        {/* Released & devs & publishers */}
        <div className="flex items-start gap-6">
          {game.released && (
            <div className="flex flex-col gap-1">
              <span className="text-[#9CA3AF] text-[13px] font-medium">Released</span>
              <span className="text-white text-base font-semibold">{game.released}</span>
            </div>
          )}
          {game.developers?.length > 0 && (
            <div className="flex flex-col gap-1">
              <span className="text-[#9CA3AF] text-[13px] font-medium">Developer</span>
              <span className="text-white text-base font-semibold">
                {game.developers.map((d) => d.name).join(", ")}
              </span>
            </div>
          )}
          {game.publishers?.length > 0 && (
            <div className="flex flex-col gap-1">
              <span className="text-[#9CA3AF] text-[13px] font-medium">Publisher</span>
              <span className="text-white text-base font-semibold">
                {game.publishers.map((p) => p.name).join(", ")}
              </span>
            </div>
          )}
        </div>

        {/* genres */}
        {game.genres?.length > 0 && (
          <div className="flex items-center gap-[10px]">
            <span className="text-[#9CA3AF] text-sm font-medium">Genres:</span>
            {game.genres.map((genre) => (
              <span
                key={genre.id}
                className="px-3 py-[6px] bg-[#232330] text-white text-[13px] font-medium rounded-md"
              >
                {genre.name}
              </span>
            ))}
          </div>
        )}

        {/* platforms */}
        {game.platforms?.length > 0 && (
          <div className="flex items-center gap-[10px]">
            <span className="text-[#9CA3AF] text-sm font-medium">Platforms:</span>
            {game.platforms.map((p) => (
              <span
                key={p.platform.id}
                className="px-3 py-[6px] bg-[#232330] text-[#9CA3AF] text-[13px] rounded-md border border-[#3C3C4B]"
              >
                {p.platform.name}
              </span>
            ))}
          </div>
        )}

        {/* description */}
        {game.description_raw && (
          <p className="text-[#9CA3AF] text-base leading-[1.7] max-w-[900px]">
            {game.description_raw}
          </p>
        )}

        <Link
          to={`/games/${game_id}/developers-team`}
          className="inline-flex self-start px-7 py-[14px] bg-[#7C3AED] text-white font-semibold rounded-xl hover:bg-[#6D28D9] transition-colors"
        >
          View Developers
        </Link>
      </div>
    </div>
  );
}
