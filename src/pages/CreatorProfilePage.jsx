import { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import GameCard from "../components/shared/GameCard";
import Loader from "../components/shared/Loader";
import ErrorState from "../components/shared/ErrorState";
import { fetchCreatorDetail } from "../services/api";

export default function CreatorProfilePage() {
  const { creator_id } = useParams();
  const [creator, setCreator] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

const loadCreator = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCreatorDetail(creator_id);
      setCreator(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [creator_id]);

  useEffect(() => {
    loadCreator();
  }, [loadCreator]);

  if (loading) return <Loader />;
  if (error) return <ErrorState message={error} onRetry={loadCreator} />;
  if (!creator) return null;

  return (
    <div>
      <div className="bg-[#16161E] px-20 py-12 flex items-center gap-10">
        <div className="w-[140px] h-[140px] rounded-full bg-[#323246] overflow-hidden flex-shrink-0">
          {creator.image ? (
            <img src={creator.image} alt={creator.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#9CA3AF] text-4xl font-semibold">
              {creator.name?.charAt(0)}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3 flex-1">
          <h1 className="text-white text-4xl font-bold">{creator.name}</h1>

          {creator.description && (
            <p className="text-[#9CA3AF] text-base leading-[1.7] max-w-[800px]">
              {creator.description.replace(/<[^>]*>/g, "")}
            </p>
          )}

          <div className="flex items-center gap-10 mt-1">
            {creator.games_count !== undefined && (
              <div className="flex flex-col gap-1">
                <span className="text-[#9CA3AF] text-[13px] font-medium">Games</span>
                <span className="text-[#7C3AED] text-base font-semibold">{creator.games_count}</span>
              </div>
            )}
            {creator.positions?.length > 0 && (
              <div className="flex flex-col gap-1">
                <span className="text-[#9CA3AF] text-[13px] font-medium">Known For</span>
                <span className="text-[#7C3AED] text-base font-semibold">
                  {creator.positions.map((p) => p.name).join(", ")}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {creator.games?.length > 0 && (
        <div className="px-20 pt-12 pb-20">
          <h2 className="text-white text-[28px] font-bold mb-8">Associated Games</h2>
          <div className="grid grid-cols-4 gap-6">
            {creator.games.map((game) => (
              <GameCard
                key={game.id}
                id={game.id}
                name={game.name}
                image={game.background_image}
                rating={game.rating}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
