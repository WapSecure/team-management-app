import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Filter } from "lucide-react";
import SearchComponent from "@/assets/icons/components/search-icon-component";
import { nigerianBanks } from "@/lib/mock-data";
import { colors } from "@/lib/colors";

interface FilterControlsProps {
  search: string;
  onSearchChange: (value: string) => void;
  entityFilter: string;
  onEntityFilterChange: (value: string) => void;
  onCreate: () => void;
}

export const TeamsFilterControls = ({
  search,
  onSearchChange,
  entityFilter,
  onEntityFilterChange,
  onCreate,
}: FilterControlsProps) => (
  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
      <div className="relative min-w-0 flex-1 lg:flex-none lg:w-[400px]">
        <Input
          placeholder="Search by team name or code"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 pr-4 py-2 w-full border-gray-300 text-sm"
        />
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
          <SearchComponent className="text-gray-400 w-4 h-4" />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1 lg:flex-none">
        <Select value={entityFilter} onValueChange={onEntityFilterChange}>
          <SelectTrigger
            className="w-full sm:w-60 text-sm"
            style={{
              borderColor: colors.primary.lightBlue,
              color: colors.primary.lightBlue,
            }}
          >
            <SelectValue>
              <span className="truncate">{`Entity: ${entityFilter}`}</span>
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
          size="sm"
          style={{
            borderColor: colors.primary.lightBlue,
            color: colors.primary.lightBlue,
          }}
          className="hover:bg-[#299CCA] hover:text-white whitespace-nowrap"
        >
          <Filter className="w-4 h-4 mr-2" />
          More Filters
        </Button>
      </div>
    </div>

    <div className="flex-shrink-0">
      <Button
        onClick={onCreate}
        size="sm"
        className="whitespace-nowrap w-full sm:w-auto"
        style={{ backgroundColor: colors.primary.blue }}
      >
        <Plus className="w-4 h-4 mr-2" />
        <span className="hidden sm:inline">Create New Team</span>
        <span className="sm:hidden">Create Team</span>
      </Button>
    </div>
  </div>
);