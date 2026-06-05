export default function SearchBar({ value, onChange, placeholder = "Search games..." }) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="flex-1 bg-[#1C1C26] border border-[#323241] rounded-[10px] px-4 py-3 text-white text-[15px] placeholder:text-[#9CA3AF] outline-none focus:border-[#7C3AED] transition-colors"
    />
  );
}
