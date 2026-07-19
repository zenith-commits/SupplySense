import React from "react";
import { motion } from "framer-motion";
import {
  Bell,
  Settings,
  User,
  Search,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAppContext } from "../../context/AppContext";
import useAuth from "../../hooks/useAuth";

export default function TopNav() {
  const { notifications } = useAppContext();
  const { logout, user } = useAuth();

  const navigate = useNavigate();

  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);

  const unreadCount = notifications.length;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <motion.header
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 right-0 left-0 lg:left-64 h-16 bg-surface border-b border-border flex items-center justify-between px-6 z-30"
    >
      {/* Search */}

      <div className="flex-1 max-w-md hidden md:flex">
        <div className="relative flex-1">

          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary"
            size={18}
          />

          <input
            type="text"
            placeholder="Search inventory, suppliers, shipments..."
            className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-text placeholder-secondary focus:outline-none focus:border-primary transition-colors"
          />

        </div>
      </div>

      {/* Right */}

      <div className="flex items-center gap-4 ml-auto">

        {/* Mobile Search */}

        <button
          onClick={() => setSearchOpen(!searchOpen)}
          className="md:hidden p-2 hover:bg-border rounded-lg transition-colors text-secondary hover:text-text"
        >
          <Search size={20} />
        </button>

        {/* Notifications */}

        <div className="relative">

          <button className="relative p-2 hover:bg-border rounded-lg transition-colors text-secondary hover:text-text">

            <Bell size={20} />

            {unreadCount > 0 && (

              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-1 right-1 w-4 h-4 bg-danger rounded-full text-white text-xs flex items-center justify-center"
              >
                {unreadCount > 9 ? "9+" : unreadCount}
              </motion.span>

            )}

          </button>

        </div>

        {/* User */}

        <div className="relative">

          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-3 p-2 rounded-xl hover:bg-border transition"
          >

            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">

              <User
                size={18}
                className="text-white"
              />

            </div>

            <div className="hidden sm:flex flex-col items-start">

              <span className="text-sm font-semibold text-white">

                {user?.name || "Admin"}

              </span>

              <span className="text-xs text-secondary">

                {user?.email || "admin@supplysense.ai"}

              </span>

            </div>

            <ChevronDown
              size={16}
              className="hidden sm:block text-secondary"
            />

          </button>

          {dropdownOpen && (

            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full right-0 mt-2 w-60 bg-surface border border-border rounded-xl shadow-2xl overflow-hidden z-50"
            >

              <div className="px-4 py-4 border-b border-border">

                <p className="font-semibold text-white">

                  {user?.name || "Admin"}

                </p>

                <p className="text-sm text-secondary">

                  {user?.email || "admin@supplysense.ai"}

                </p>

              </div>

              <button
                className="w-full text-left px-4 py-3 hover:bg-border transition flex items-center gap-3 text-white"
              >
                <User size={16} />
                Profile
              </button>

              <button
                onClick={() => navigate("/settings")}
                className="w-full text-left px-4 py-3 hover:bg-border transition flex items-center gap-3 text-white"
              >
                <Settings size={16} />
                Settings
              </button>

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-3 text-danger hover:bg-border transition flex items-center gap-3 border-t border-border"
              >
                <LogOut size={16} />
                Logout
              </button>

            </motion.div>

          )}

        </div>

      </div>
    </motion.header>
  );
}