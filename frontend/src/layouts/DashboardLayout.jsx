import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const DashboardLayout = ({ sidebar, children }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-gray-950 text-gray-100 relative">

      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static z-50 w-64 bg-gray-900 border-r border-gray-800
        h-full transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
        flex flex-col`}
      >
        <div className="p-6 text-lg font-semibold border-b border-gray-800 flex justify-between items-center">
          Dashboard
          <button
            className="md:hidden text-gray-400"
            onClick={() => setOpen(false)}
          >
            <FiX size={20} />
          </button>
        </div>

        <nav className="p-4 space-y-2 flex-1">
          {sidebar}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        {/* Mobile Menu Button */}
        <button
          className="md:hidden mb-4 text-gray-300"
          onClick={() => setOpen(true)}
        >
          <FiMenu size={24} />
        </button>

        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
