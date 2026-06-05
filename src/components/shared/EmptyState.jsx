export default function EmptyState({ message = "No results found." }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3">
      <div className="w-12 h-12 rounded-full bg-[#323241] flex items-center justify-center">
        <span className="text-[#9CA3AF] text-lg font-medium">?</span>
      </div>
      <p className="text-[#9CA3AF] text-lg text-center max-w-md">{message}</p>
    </div>
  );
}
