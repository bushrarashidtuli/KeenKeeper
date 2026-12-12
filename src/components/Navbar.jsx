
import { NavLink } from "react-router-dom";

import {
  HiOutlineHome,
  HiOutlineClock,
  HiOutlineChartBar,
  HiOutlineArchiveBox,
} from "react-icons/hi2";

const Navbar = () => {
  const navLinks = [
    { name: "Home", path: "/", icon: HiOutlineHome },
    { name: "Timeline", path: "/timeline", icon: HiOutlineClock },
    { name: "Stats", path: "/stats", icon: HiOutlineChartBar },
    { name: "Archived", path: "/archived", icon: HiOutlineArchiveBox },
  ];

  return (
    <nav className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-4 sm:h-20 sm:py-0 gap-4 sm:gap-0">

          {/* Logo */}
          <NavLink
            to="/"
            className="text-2xl font-bold text-green-700 text-center sm:text-left"
          >
            KeenKeeper
          </NavLink>

          {/* Navigation Links */}
          <div className="grid grid-cols-4 sm:flex sm:items-center gap-1 sm:gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  className={({ isActive }) =>
                    `flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-1 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                      isActive
                        ? "bg-green-700 text-white"
                        : "text-gray-600 hover:bg-green-50 hover:text-green-700"
                    }`
                  }
                >
                  <Icon size={20} />
                  <span>{link.name}</span>
                </NavLink>
              );
            })}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
