import {
    TableHeader,
    TableRow,
    TableHead,
  } from "@/components/ui/table";
  
  export const TeamsTableHeader = () => (
    <TableHeader className="bg-[#1659E6]">
      <TableRow className="hover:bg-[#1659E6]">
        <TableHead className="text-white font-semibold pl-4 sm:pl-8 lg:pl-16 min-w-[180px]">
          Team Name
        </TableHead>
        <TableHead className="text-white font-semibold text-center min-w-[100px] hidden sm:table-cell">
          Code
        </TableHead>
        <TableHead className="text-white font-semibold pl-4 sm:pl-8 lg:pl-12 min-w-[200px] hidden lg:table-cell">
          Description
        </TableHead>
        <TableHead className="text-white font-semibold min-w-[150px] hidden md:table-cell">
          Team Email
        </TableHead>
        <TableHead className="text-white font-semibold min-w-[120px] hidden md:table-cell">
          Entity
        </TableHead>
        <TableHead className="text-white font-semibold min-w-[140px]">
          Manager
        </TableHead>
      </TableRow>
    </TableHeader>
  );