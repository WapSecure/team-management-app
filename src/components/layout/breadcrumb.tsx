"use client";

import BackComponent from "@/assets/icons/components/back-icon-component";

export function Breadcrumb() {
  return (
    <div className="bg-gray-50 px-6 py-3 mt-6">
      <div className="flex items-center text-sm text-gray-600 gap-2">
        <BackComponent className="mr-2" />
        <span className="text-[#808080] font-medium">Admin Settings</span>
        <span className="mx-2">/</span>
        <span className="text-gray-900 font-bold ">Teams</span>
      </div>
    </div>
  );
}