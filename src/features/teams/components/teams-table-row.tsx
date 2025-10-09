import { Team } from "@/types/team";
import { TableRow, TableCell } from "@/components/ui/table";

interface TeamTableRowProps {
  team: Team;
  isSelected: boolean;
  entityFilter: string;
  getInitials: (name: string) => string;
  onRowClick: (team: Team, event: React.MouseEvent) => void;
  onCheckboxChange: (team: Team, checked: boolean) => void;
}

export const TeamTableRow = ({
  team,
  isSelected,
  entityFilter,
  getInitials,
  onRowClick,
  onCheckboxChange,
}: TeamTableRowProps) => {
  const initials = getInitials(team.manager);
  const hasLongInitials = initials.length > 2;

  return (
    <TableRow
      key={team.id}
      className={`cursor-pointer hover:bg-gray-50 ${
        isSelected ? "bg-blue-50" : ""
      }`}
      onClick={(e) => onRowClick(team, e)}
    >
      <TableCell className="text-gray-900 align-middle py-3">
        <div className="flex items-center pl-2 sm:pl-4 lg:pl-8">
          <input
            type="checkbox"
            className="mr-3 w-4 h-4"
            checked={isSelected}
            onChange={(e) => onCheckboxChange(team, e.target.checked)}
            onClick={(e) => e.stopPropagation()}
          />
          <div className="min-w-0 flex-1">
            <span className="text-sm font-medium truncate block">
              {team.name}
            </span>
            <div className="sm:hidden text-xs text-gray-500 mt-1">
              <span className="font-medium">Code:</span> {team.code}
            </div>
            <div className="lg:hidden text-xs text-gray-500 mt-1 line-clamp-2">
              {team.description}
            </div>
          </div>
        </div>
      </TableCell>

      <TableCell className="text-gray-900 text-center align-middle py-3 hidden sm:table-cell">
        <span className="text-sm">{team.code}</span>
      </TableCell>

      <TableCell className="text-gray-900 align-middle py-3 hidden lg:table-cell">
        <div className="pl-4 sm:pl-8">
          <span className="text-sm line-clamp-2">{team.description}</span>
        </div>
      </TableCell>

      <TableCell className="text-gray-900 align-middle py-3 hidden md:table-cell">
        <span className="text-sm truncate block">
          {entityFilter === "Access Bank Nigeria"
            ? "admin@accessbankplc.com"
            : team.email}
        </span>
      </TableCell>

      <TableCell className="text-gray-900 align-middle py-3 hidden md:table-cell">
        <span className="text-sm">
          {entityFilter === "Access Bank Nigeria"
            ? "Access Bank Nigeria"
            : team.entity}
        </span>
      </TableCell>

      <TableCell className="text-gray-900 py-3">
        <div className="flex items-center">
          <div
            className={`
            bg-[#1659E6] rounded-full flex items-center justify-center text-white flex-shrink-0
            ${hasLongInitials ? "w-10 h-10 text-xs" : "w-8 h-8 text-sm"}
          `}
          >
            {initials}
          </div>
          <span className="ml-2 text-sm truncate flex-1 min-w-0">
            {team.manager}
          </span>
        </div>
      </TableCell>
    </TableRow>
  );
};
