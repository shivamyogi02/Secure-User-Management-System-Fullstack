import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      <main className="pt-20 flex justify-center">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
