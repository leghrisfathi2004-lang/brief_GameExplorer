export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const getPages = () => {
    const pages = [];
    const max = 5;
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, start + max - 1);
    if (end - start < max - 1) start = Math.max(1, end - max + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-3 py-5">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className="px-[18px] py-[10px] rounded-lg text-sm bg-[#1C1C26] text-[#9CA3AF] border border-[#323241] hover:border-[#7C3AED] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        Previous
      </button>

    {/* pages, 5 numbers */}
      {getPages().map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-3 py-[10px] rounded-lg text-sm min-w-[40px] transition-colors ${
            page === currentPage
              ? "bg-[#7C3AED] text-white font-medium"
              : "bg-[#1C1C26] text-[#9CA3AF] border border-[#323241] hover:border-[#7C3AED] hover:text-white"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className="px-[18px] py-[10px] rounded-lg text-sm bg-[#1C1C26] text-[#9CA3AF] border border-[#323241] hover:border-[#7C3AED] hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        Next
      </button>
    </div>
  );
}