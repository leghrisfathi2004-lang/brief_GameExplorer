export default function DeveloperCard({ name, image, role }) {
  return (
    <div className="bg-[#16161E] rounded-[14px] p-6 pt-8 pb-7 flex flex-col items-center gap-[14px]">
      <div className="w-16 h-16 rounded-full bg-[#323246] overflow-hidden flex-shrink-0">
        {image ? (
          <img src={image} alt={name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#9CA3AF] text-xl font-semibold">
            {name?.charAt(0)}
          </div>
        )}
      </div>
      <h3 className="text-white font-semibold text-base text-center">{name}</h3>
      {role && (
        <span className="inline-flex px-3 py-1 bg-[#7C3AED]/10 text-[#7C3AED] text-[13px] font-medium rounded-md">
          {role}
        </span>
      )}
    </div>
  );
}
