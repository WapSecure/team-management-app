"use client";

import LogoComponent from "@/assets/icons/components/logo-icon-component";
import SearchComponent from "@/assets/icons/components/search-icon-component";
import BellComponent from "@/assets/icons/components/bell-icon-component";
import BoxComponent from "@/assets/icons/components/box-icon-component";
import ProfileComponent from "@/assets/icons/components/profile-icon-component";
import { Input } from "@/components/ui/input";

export function Navbar() {
  const menuItems = [
    "Home",
    "Workbench",
    "Tickets",
    "Service Catalogue",
    "Knowledge Management",
    "Admin Settings",
  ];

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-[26px] flex-1">
          <LogoComponent />
          <div className="relative w-80">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <SearchComponent className="text-gray-400" />
            </div>
            <Input
              placeholder="Search for anything"
              className="pl-10 pr-4 py-2 w-full border-gray-300"
            />
          </div>
        </div>

        <div className="flex items-center space-x-6 flex-1 justify-center">
          {menuItems.map((item) => (
            <button
              key={item}
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors whitespace-nowrap"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-4 flex-1 justify-end">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <BellComponent className="text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <BoxComponent className="text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ProfileComponent className="text-gray-600" />
          </button>
        </div>
      </div>
    </nav>
  );
}
