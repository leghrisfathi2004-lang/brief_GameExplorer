import { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import DeveloperCard from "../components/DeveloperCard";
import Loader from "../components/shared/Loader";
import ErrorState from "../components/shared/ErrorState";
import EmptyState from "../components/shared/EmptyState";
import { fetchGameDetail, fetchGameDevelopers } from "../services/api";

export default function DevelopersTeamPage() {
  const { game_id } = useParams();
  const [gameName, setGameName] = useState("");
  const [developers, setDevelopers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [gameData, devData] = await Promise.all([
        fetchGameDetail(game_id),
        fetchGameDevelopers(game_id),
      ]);
      setGameName(gameData.name);
      setDevelopers(devData.results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [game_id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) return <Loader />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;

  return (
    <div>
      <div className="px-20 pt-12 pb-10 flex flex-col gap-2">
        <Link
          to={`/games/${game_id}`}
          className="text-[#7C3AED] text-sm font-medium hover:underline"
        >
          Back to {gameName}
        </Link>
        <h1 className="text-white text-4xl font-bold">Development Team</h1>
        <p className="text-[#9CA3AF] text-base">
          The people behind {gameName}
        </p>
      </div>

      <div className="px-20 pb-20">
        {developers.length === 0 ? (
          <EmptyState message="No developer information available for this game." />
        ) : (
          <div className="grid grid-cols-4 gap-6">
            {developers.map((dev) => (
              <DeveloperCard
                key={dev.id}
                name={dev.name}
                image={dev.image}
                role={dev.positions?.map((p) => p.name).join(", ")}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
