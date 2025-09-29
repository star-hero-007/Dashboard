import { useState } from "react";
import { Search, Filter, X, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { z } from "zod";

// Input validation schema
const filterSchema = z.object({
  searchTerm: z.string().max(100, "Search term must be less than 100 characters"),
  category: z.string(),
  status: z.string(),
  priority: z.string(),
  assignedTo: z.string(),
  dateRange: z.string()
});

interface FilterOption {
  value: string;
  label: string;
}

interface IncidentFiltersProps {
  filters: {
    category: string;
    status: string;
    priority: string;
    assignedTo: string;
    dateRange: string;
    searchTerm: string;
  };
  onFiltersChange: (filters: any) => void;
  filterOptions: {
    categories: FilterOption[];
    assignees: FilterOption[];
  };
}

const statusOptions = [
  { value: "all", label: "All Statuses" },
  { value: "pending", label: "Pending" },
  { value: "in-progress", label: "In Progress" },
  { value: "resolved", label: "Resolved" }
];

const priorityOptions = [
  { value: "all", label: "All Priorities" },
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "urgent", label: "Urgent" }
];

const dateRangeOptions = [
  { value: "all", label: "All Time" },
  { value: "7", label: "Last 7 days" },
  { value: "30", label: "Last 30 days" },
  { value: "90", label: "Last 90 days" }
];

export function IncidentFilters({ filters, onFiltersChange, filterOptions }: IncidentFiltersProps) {
  const [searchError, setSearchError] = useState<string>("");

  const handleFilterChange = (key: string, value: string) => {
    // Validate search input
    if (key === "searchTerm") {
      try {
        filterSchema.pick({ searchTerm: true }).parse({ searchTerm: value });
        setSearchError("");
      } catch (error) {
        if (error instanceof z.ZodError) {
          setSearchError(error.issues[0]?.message || "Invalid input");
          return;
        }
      }
    }

    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const clearAllFilters = () => {
    onFiltersChange({
      category: "all",
      status: "all",
      priority: "all",
      assignedTo: "all", 
      dateRange: "all",
      searchTerm: ""
    });
    setSearchError("");
  };

  const hasActiveFilters = Object.entries(filters).some(([key, value]) => 
    key !== "searchTerm" && value !== "all" || key === "searchTerm" && value !== ""
  );

  return (
    <div className="dashboard-card p-6">
      <div className="flex items-center gap-2 mb-6">
        <Filter className="w-5 h-5 text-muted-foreground" />
        <h3 className="font-semibold text-foreground">Filter Incidents</h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="ml-auto text-primary hover:text-primary-glow"
          >
            <X className="w-4 h-4 mr-1" />
            Clear All
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Search */}
        <div className="lg:col-span-2">
          <label className="text-sm font-medium text-foreground mb-2 block">
            Search
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by ID or title..."
              value={filters.searchTerm}
              onChange={(e) => handleFilterChange("searchTerm", e.target.value)}
              className="pl-10"
              maxLength={100}
            />
          </div>
          {searchError && (
            <p className="text-destructive text-sm mt-1">{searchError}</p>
          )}
        </div>

        {/* Category */}
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            Category
          </label>
          <Select value={filters.category} onValueChange={(value) => handleFilterChange("category", value)}>
            <SelectTrigger>
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {filterOptions.categories.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Status */}
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            Status
          </label>
          <Select value={filters.status} onValueChange={(value) => handleFilterChange("status", value)}>
            <SelectTrigger>
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Priority */}
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            Priority
          </label>
          <Select value={filters.priority} onValueChange={(value) => handleFilterChange("priority", value)}>
            <SelectTrigger>
              <SelectValue placeholder="All Priorities" />
            </SelectTrigger>
            <SelectContent>
              {priorityOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Assigned To */}
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            Assignee
          </label>
          <Select value={filters.assignedTo} onValueChange={(value) => handleFilterChange("assignedTo", value)}>
            <SelectTrigger>
              <SelectValue placeholder="All Assignees" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Assignees</SelectItem>
              {filterOptions.assignees.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Date Range */}
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            Date Range
          </label>
          <Select value={filters.dateRange} onValueChange={(value) => handleFilterChange("dateRange", value)}>
            <SelectTrigger>
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue placeholder="All Time" />
            </SelectTrigger>
            <SelectContent>
              {dateRangeOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}