import { Link } from "react-router-dom";

export default function CreatorCard({ id, name, image, gamesCount }) {
  return (
    <Link to={`/creators/${id}`} className="block group">
      <div className="bg-[#16161E] rounded-[14px] p-6 pt-9 pb-7 flex flex-col items-center gap-4 shadow-md transition-transform group-hover:scale-[1.02]">
        <div className="w-20 h-20 rounded-full bg-[#323246] overflow-hidden flex-shrink-0">
          {image ? (
            <img src={image} alt={name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#9CA3AF] text-2xl font-semibold">
              {name?.charAt(0)}
            </div>
          )}
        </div>
        <h3 className="text-white font-semibold text-lg text-center">{name}</h3>
        {gamesCount !== undefined && (
          <span className="text-[#9CA3AF] text-[13px]">{gamesCount} games</span>
        )}
      </div>
    </Link>
  );
}
