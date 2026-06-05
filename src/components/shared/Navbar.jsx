import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/games", label: "Games" },
  { to: "/creators", label: "Creators" },
];

export default function Navbar() {
  const { pathname } = useLocation();

  const isActive = (path) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <nav className="bg-[#0F0F15] px-20 h-[72px] flex items-center justify-between sticky top-0 z-50">
      <Link to="/" className="text-[#7C3AED] text-[22px] font-bold tracking-tight">
        GameExplorer
      </Link>
      <div className="flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`text-base transition-colors ${
              isActive(link.to)
                ? "text-white font-medium"
                : "text-[#9CA3AF] hover:text-white"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
