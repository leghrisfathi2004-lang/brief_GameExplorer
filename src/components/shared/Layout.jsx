import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#0D0D12]">
      <Navbar />
      <Outlet />
    </div>
  );
}
