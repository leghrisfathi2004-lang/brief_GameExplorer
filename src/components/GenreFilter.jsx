export default function GenreFilter({ genres, selected, onSelect }) {
  return (
    <div className="flex items-center gap-3 flex-wrap">
      {genres.map((genre) => (
        <button
          key={genre}
          onClick={() => onSelect(genre)}
          className={`px-[18px] py-[10px] rounded-lg text-sm transition-colors ${
            selected === genre
              ? "bg-[#7C3AED] text-white font-medium"
              : "bg-[#1C1C26] text-[#9CA3AF] border border-[#323241] hover:border-[#7C3AED] hover:text-white"
          }`}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}
