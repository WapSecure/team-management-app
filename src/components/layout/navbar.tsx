"use client";

import LogoComponent from "@/assets/icons/components/logo-icon-component";
import SearchComponent from "@/assets/icons/components/search-icon-component";
import BellComponent from "@/assets/icons/components/bell-icon-component";
import BoxComponent from "@/assets/icons/components/box-icon-component";
import ProfileComponent from "@/assets/icons/components/profile-icon-component";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    "Home",
    "Workbench",
    "Tickets",
    "Service Catalogue",
    "Knowledge Management",
    "Admin Settings",
  ];

  return (
    <nav className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <LogoComponent className="w-8 h-8 sm:w-auto sm:h-auto" />
          <div className="relative hidden sm:block w-80">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <SearchComponent className="text-gray-400 w-4 h-4" />
            </div>
            <Input
              placeholder="Search for anything"
              className="pl-10 pr-4 py-2 w-full border-gray-300 text-sm"
            />
          </div>
        </div>

        <div className="hidden lg:flex items-center space-x-6 flex-1 justify-center">
          {menuItems.map((item) => (
            <button
              key={item}
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors whitespace-nowrap"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
          <button className="sm:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <SearchComponent className="text-gray-600 w-4 h-4" />
          </button>

          <div className="hidden sm:flex items-center space-x-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <BellComponent className="text-gray-600 w-4 h-4" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <BoxComponent className="text-gray-600 w-4 h-4" />
            </button>
          </div>

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ProfileComponent className="text-gray-600 w-4 h-4" />
          </button>

          <button
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="text-gray-600 w-4 h-4" />
            ) : (
              <Menu className="text-gray-600 w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 mt-3 pt-3">
          <div className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item}
                className="block w-full text-left px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
