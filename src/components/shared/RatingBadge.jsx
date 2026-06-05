export default function RatingBadge({ rating, variant = "subtle", size = "sm" }) {
  if (!rating) return null;

  const sizes = {
    sm: "px-2 py-[3px] text-xs",
    md: "px-[10px] py-1 text-[13px]",
    lg: "px-4 py-2 text-xl",
  };

  const variants = {
    solid: "bg-[#7C3AED] text-white",
    subtle: "bg-[#7C3AED]/15 text-[#7C3AED]",
  };

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-lg ${sizes[size]} ${variants[variant]}`}
    >
      {"★ "}{rating}
    </span>
  );
}
