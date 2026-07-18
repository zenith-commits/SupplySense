import React from "react";
import { motion } from "framer-motion";
import {
  Bell,
  Settings,
  User,
  Search,
  LogOut,
} from "lucide-react";
import { useAppContext } from "../../context/AppContext";

export default function TopNav() {
  const { notifications } = useAppContext();
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);

  const unreadCount = notifications.length;

  return (
    <motion.header
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 right-0 left-0 lg:left-64 h-16 bg-surface border-b border-border flex items-center justify-between px-6 z-30"
    >
      {/* Search Bar */}
      <div className="flex-1 max-w-md hidden md:flex">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={18} />
          <input
            type="text"
            placeholder="Search inventory, shipments..."
            className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-text placeholder-secondary focus:outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>

      {/* Right Actions */}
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

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 p-2 hover:bg-border rounded-lg transition-colors"
          >
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User size={16} className="text-white" />
            </div>
            <span className="hidden sm:inline text-sm font-medium text-text">John Doe</span>
          </button>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full right-0 mt-2 w-48 bg-surface border border-border rounded-lg shadow-lg overflow-hidden z-50"
            >
              <button className="w-full text-left px-4 py-2 text-text hover:bg-border transition-colors flex items-center gap-2">
                <User size={16} />
                Profile
              </button>
              <button className="w-full text-left px-4 py-2 text-text hover:bg-border transition-colors flex items-center gap-2">
                <Settings size={16} />
                Settings
              </button>
              <button className="w-full text-left px-4 py-2 text-danger hover:bg-border transition-colors flex items-center gap-2 border-t border-border">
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
