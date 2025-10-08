"use client";

import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import { Team } from "@/types/team";
import { Table, TableBody, TableRow, TableCell } from "@/components/ui/table";
import { Pagination } from "@/components/ui/pagination";
import { TableRowAction } from "@/components/ui/table-row-action";
import { TeamsTableHeader } from "./teams-table-header";
import { TeamTableRow } from "./teams-table-row";
import { TeamsFilterControls } from "./teams-filter-controls";

interface TeamsTableProps {
  teams: Team[];
  onEdit: (team: Team) => void;
  onDelete: (team: Team) => void;
  onCreate: () => void;
  loading?: boolean;
}

export function TeamsTable({
  teams,
  onEdit,
  onDelete,
  onCreate,
  loading,
}: TeamsTableProps) {
  const [search, setSearch] = useState("");
  const [entityFilter, setEntityFilter] = useState("Access Bank Nigeria");
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [actionBoxPosition, setActionBoxPosition] = useState({ top: 0, left: 0 });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const tableRef = useRef<HTMLDivElement>(null);

  const filteredTeams = useMemo(() => 
    teams.filter((team) => {
      const matchesSearch = search === "" ||
        team.name.toLowerCase().includes(search.toLowerCase()) ||
        team.code.toLowerCase().includes(search.toLowerCase());
      const matchesEntity = entityFilter === "all" || team.entity === entityFilter;
      return matchesSearch && matchesEntity;
    }),
  [teams, search, entityFilter]);

  const paginatedTeams = useMemo(() => {
    const startIndex = (page - 1) * pageSize;
    return filteredTeams.slice(startIndex, startIndex + pageSize);
  }, [filteredTeams, page, pageSize]);

  const totalPages = Math.ceil(filteredTeams.length / pageSize);

  const getInitials = useCallback((name: string) => 
    name.split(" ").map((n) => n[0]).join("").toUpperCase(),
  []);

  const handleRowClick = useCallback((team: Team, event: React.MouseEvent) => {
    if ((event.target as HTMLElement).tagName === "INPUT") return;

    const rowElement = event.currentTarget as HTMLTableRowElement;
    const rect = rowElement.getBoundingClientRect();
    const tableRect = tableRef.current?.getBoundingClientRect();

    if (tableRect) {
      setActionBoxPosition({
        top: rect.top - tableRect.top + rect.height / 2 - 56,
        left: rect.left - tableRect.left + rect.width - 200,
      });
    }

    setSelectedTeam(team === selectedTeam ? null : team);
  }, [selectedTeam]);

  const handleCheckboxChange = useCallback((team: Team, checked: boolean) => {
    setSelectedTeam(checked ? team : null);
  }, []);

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
    setSelectedTeam(null);
  }, []);

  const handlePageSizeChange = useCallback((newPageSize: number) => {
    setPageSize(newPageSize);
    setPage(1);
    setSelectedTeam(null);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (tableRef.current && !tableRef.current.contains(event.target as Node)) {
        setSelectedTeam(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={tableRef} className="bg-white rounded-lg border border-gray-200 mx-4 sm:mx-6 my-4 sm:my-6 relative">
      <div className="p-4 sm:p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Teams</h2>
        </div>
        <TeamsFilterControls
          search={search}
          onSearchChange={setSearch}
          entityFilter={entityFilter}
          onEntityFilterChange={setEntityFilter}
          onCreate={onCreate}
        />
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TeamsTableHeader />
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-gray-900">
                  Loading teams...
                </TableCell>
              </TableRow>
            ) : paginatedTeams.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-gray-900">
                  No teams found.
                </TableCell>
              </TableRow>
            ) : (
              paginatedTeams.map((team) => (
                <TeamTableRow
                  key={team.id}
                  team={team}
                  isSelected={selectedTeam?.id === team.id}
                  entityFilter={entityFilter}
                  getInitials={getInitials}
                  onRowClick={handleRowClick}
                  onCheckboxChange={handleCheckboxChange}
                />
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {selectedTeam && (
        <TableRowAction
          onEdit={() => onEdit(selectedTeam)}
          onDelete={() => onDelete(selectedTeam)}
          position={actionBoxPosition}
        />
      )}

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        pageSize={pageSize}
        totalItems={filteredTeams.length}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />
    </div>
  );
}