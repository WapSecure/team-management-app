"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) {
  const getVisiblePages = () => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages = [];
    const maxVisiblePages = 5;

    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between p-4 border-t border-gray-200 gap-4">
      <div className="flex items-center space-x-2 order-2 sm:order-1">
        <span className="text-sm text-gray-600 whitespace-nowrap">
          Page Size
        </span>
        <Select
          value={pageSize.toString()}
          onValueChange={(value) => onPageSizeChange(Number(value))}
        >
          <SelectTrigger className="w-20 border-gray-300 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="5">5</SelectItem>
            <SelectItem value="10">10</SelectItem>
            <SelectItem value="20">20</SelectItem>
            <SelectItem value="50">50</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Page Navigation */}
      <div className="flex items-center space-x-1 order-1 sm:order-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="border-gray-300 h-8 px-2"
        >
          &lt;
        </Button>
        {getVisiblePages().map((pageNum) => {
          const isCurrentPage = currentPage === pageNum;
          return (
            <Button
              key={pageNum}
              variant="outline"
              size="sm"
              onClick={() => onPageChange(pageNum)}
              className={`border-gray-300 h-8 px-3 text-sm ${
                isCurrentPage
                  ? "bg-[#1659E6] text-white border-[#1659E6]"
                  : "text-gray-700"
              }`}
            >
              {pageNum}
            </Button>
          );
        })}
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="border-gray-300 h-8 px-2"
        >
          &gt;
        </Button>
      </div>

      <div className="flex items-center space-x-4 order-3">
        <span className="text-sm text-gray-600 whitespace-nowrap hidden sm:block">
          Page {currentPage} of {totalPages}
        </span>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600 whitespace-nowrap hidden md:block">
            Go to page
          </span>
          <Input
            type="number"
            min="1"
            max={totalPages}
            className="w-16 border-gray-300 text-sm"
            value={currentPage}
            onChange={(e) => {
              const newPage = Math.max(
                1,
                Math.min(totalPages, Number(e.target.value) || 1)
              );
              onPageChange(newPage);
            }}
          />
        </div>
      </div>
    </div>
  );
}
