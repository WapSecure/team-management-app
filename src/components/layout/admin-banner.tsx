'use client';

import HomeComponent from "@/assets/icons/components/home-icon-component";
import CloseComponent from "@/assets/icons/components/close-icon-component";

export function AdminBanner() {
  return (
    <div className="bg-[#1659E6] px-6 py-2 relative">
      <div className="flex items-center">
        <HomeComponent className="text-white mr-2" />
        <div className="flex items-center bg-white mt-1.5 rounded-t-lg px-3 py-2 -mb-2">
          <span className="text-gray-900 text-sm font-medium mr-2">Admin Settings</span>
          <button className="p-1 hover:bg-gray-100 rounded transition-colors">
            <CloseComponent className="text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
}