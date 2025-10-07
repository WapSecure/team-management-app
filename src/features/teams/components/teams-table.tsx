"use client";

import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import { Team } from "@/types/team";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus } from "lucide-react";
import SearchComponent from "@/assets/icons/components/search-icon-component";
import { Pagination } from "@/components/ui/pagination";
import { TableRowAction } from "@/components/ui/table-row-action";
import { nigerianBanks } from "@/lib/mock-data";
import { colors } from "@/lib/colors";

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
  const [actionBoxPosition, setActionBoxPosition] = useState({
    top: 0,
    left: 0,
  });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const tableRef = useRef<HTMLDivElement>(null);

  const filteredTeams = useMemo(() => {
    return teams.filter((team) => {
      const matchesSearch =
        search === "" ||
        team.name.toLowerCase().includes(search.toLowerCase()) ||
        team.code.toLowerCase().includes(search.toLowerCase());

      const matchesEntity =
        entityFilter === "all" || team.entity === entityFilter;

      return matchesSearch && matchesEntity;
    });
  }, [teams, search, entityFilter]);

  const paginatedTeams = useMemo(() => {
    const startIndex = (page - 1) * pageSize;
    return filteredTeams.slice(startIndex, startIndex + pageSize);
  }, [filteredTeams, page, pageSize]);

  const totalPages = Math.ceil(filteredTeams.length / pageSize);

  const getInitials = useCallback((name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  }, []);

  const handleRowClick = useCallback(
    (team: Team, event: React.MouseEvent) => {
      if ((event.target as HTMLElement).tagName === "INPUT") {
        return;
      }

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
    },
    [selectedTeam]
  );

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
      if (
        tableRef.current &&
        !tableRef.current.contains(event.target as Node)
      ) {
        setSelectedTeam(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      ref={tableRef}
      className="bg-white rounded-lg border border-gray-200 mx-6 my-6 relative"
    >
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Teams</h2>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative w-80">
              <Input
                placeholder="Search by team name or code"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border-gray-300"
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <SearchComponent className="text-gray-400" />
              </div>
            </div>

            <Select value={entityFilter} onValueChange={setEntityFilter}>
              <SelectTrigger
                className="w-60"
                style={{
                  borderColor: colors.primary.lightBlue,
                  color: colors.primary.lightBlue,
                }}
              >
                {/* Fixed: Use the actual value with prefix */}
                <SelectValue>
                  {`Entity: ${entityFilter}`}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {nigerianBanks.map((bank) => (
                  <SelectItem key={bank} value={bank}>
                    {bank}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              style={{
                borderColor: colors.primary.lightBlue,
                color: colors.primary.lightBlue,
              }}
              className="hover:bg-[#299CCA] hover:text-white"
            >
              More Filters
            </Button>
          </div>

          <Button
            onClick={onCreate}
            style={{ backgroundColor: colors.primary.blue }}
            className="hover:bg-[#1348C4] text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create New Team
          </Button>
        </div>
      </div>

      <Table>
        <TableHeader className="bg-[#1659E6]">
          <TableRow className="hover:bg-[#1659E6]">
            <TableHead className="text-white font-semibold pl-16 w-[200px]">
              Team Name
            </TableHead>
            <TableHead className="text-white font-semibold text-center w-[120px]">
              Code
            </TableHead>
            <TableHead className="text-white font-semibold pl-12 w-[250px]">
              Description
            </TableHead>
            <TableHead className="text-white font-semibold w-[200px]">
              Team Email
            </TableHead>
            <TableHead className="text-white font-semibold w-[150px]">
              Entity
            </TableHead>
            <TableHead className="text-white font-semibold w-[180px]">
              Manager
            </TableHead>
          </TableRow>
        </TableHeader>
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
              <TableRow
                key={team.id}
                className={`cursor-pointer hover:bg-gray-50 ${
                  selectedTeam?.id === team.id ? "bg-blue-50" : ""
                }`}
                onClick={(e) => handleRowClick(team, e)}
              >
                <TableCell className="text-gray-900 text-center align-middle">
                  <div className="flex items-center justify-start pl-8">
                    <input
                      type="checkbox"
                      className="mr-3"
                      checked={selectedTeam?.id === team.id}
                      onChange={(e) =>
                        handleCheckboxChange(team, e.target.checked)
                      }
                      onClick={(e) => e.stopPropagation()}
                    />
                    <span className="text-left">{team.name}</span>
                  </div>
                </TableCell>

                <TableCell className="text-gray-900 text-center align-middle">
                  {team.code}
                </TableCell>

                <TableCell className="text-gray-900 align-middle">
                  <div className="flex pl-8">
                    <span className="text-left max-w-xs">
                      {team.description}
                    </span>
                  </div>
                </TableCell>

                <TableCell className="text-gray-900 align-middle">
                  {entityFilter === "Access Bank Nigeria"
                    ? "admin@accessbankplc.com"
                    : team.email}
                </TableCell>

                <TableCell className="text-gray-900 align-middle">
                  {entityFilter === "Access Bank Nigeria"
                    ? "Access Bank Nigeria"
                    : team.entity}
                </TableCell>

                <TableCell className="text-gray-900 ">
                  <div className="flex">
                    <div className="w-8 h-8 bg-[#1659E6] rounded-full flex items-center justify-center text-white text-xs mr-2 flex-shrink-0">
                      {getInitials(team.manager)}
                    </div>
                    <span>{team.manager}</span>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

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