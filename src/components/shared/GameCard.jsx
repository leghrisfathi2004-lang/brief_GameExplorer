import { Link } from "react-router-dom";
import RatingBadge from "./RatingBadge";

export default function GameCard({ id, name, image, rating, released, variant = "default" }) {
  if (variant === "featured") {
    return (
      <Link to={`/games/${id}`} className="block group">
        <div className="relative h-[240px] rounded-2xl overflow-hidden shadow-lg transition-transform group-hover:scale-[1.02]">
          {image ? (
            <img src={image} alt={name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-[#232330]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-white font-semibold text-lg truncate mr-3">{name}</h3>
              <RatingBadge rating={rating} variant="solid" size="md" />
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/games/${id}`} className="block group">
      <div className="bg-[#16161E] rounded-[14px] overflow-hidden shadow-lg transition-transform group-hover:scale-[1.02]">
        <div className="h-[200px] bg-[#232330] overflow-hidden">
          {image ? (
            <img src={image} alt={name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#9CA3AF]">
              No Image
            </div>
          )}
        </div>
        <div className="p-4 flex flex-col gap-2">
          <h3 className="text-white font-semibold text-base truncate">{name}</h3>
          <div className="flex items-center justify-between">
            {released && (
              <span className="text-[#9CA3AF] text-[13px]">{released}</span>
            )}
            <RatingBadge rating={rating} />
          </div>
        </div>
      </div>
    </Link>
  );
}
