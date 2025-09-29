import { useState } from "react";
import { ArrowUpDown, ArrowUp, ArrowDown, Eye, Edit, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { ServiceRequest } from "@/services/api";

interface IncidentTableProps {
  incidents: ServiceRequest[];
}

type SortField = "id" | "title" | "category" | "status" | "priority" | "createdAt" | "assignedTo";
type SortDirection = "asc" | "desc";

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "urgent": return "bg-destructive text-destructive-foreground";
    case "high": return "bg-warning text-warning-foreground"; 
    case "medium": return "bg-info text-info-foreground";
    case "low": return "bg-muted text-muted-foreground";
    default: return "bg-muted text-muted-foreground";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "resolved": return "bg-success text-success-foreground";
    case "in-progress": return "bg-warning text-warning-foreground";
    case "pending": return "bg-muted text-muted-foreground";
    default: return "bg-muted text-muted-foreground";
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short", 
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
};

export function IncidentTable({ incidents }: IncidentTableProps) {
  const [sortField, setSortField] = useState<SortField>("createdAt");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const sortedIncidents = [...incidents].sort((a, b) => {
    let aValue: string | number;
    let bValue: string | number;

    switch (sortField) {
      case "createdAt":
        aValue = new Date(a.createdAt).getTime();
        bValue = new Date(b.createdAt).getTime();
        break;
      case "priority":
        const priorityOrder = { "urgent": 4, "high": 3, "medium": 2, "low": 1 };
        aValue = priorityOrder[a.priority as keyof typeof priorityOrder] || 0;
        bValue = priorityOrder[b.priority as keyof typeof priorityOrder] || 0;
        break;
      case "status":
        const statusOrder = { "pending": 1, "in-progress": 2, "resolved": 3 };
        aValue = statusOrder[a.status as keyof typeof statusOrder] || 0;
        bValue = statusOrder[b.status as keyof typeof statusOrder] || 0;
        break;
      default:
        aValue = (a[sortField] || "").toString().toLowerCase();
        bValue = (b[sortField] || "").toString().toLowerCase();
    }

    if (sortDirection === "asc") {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    }
  });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-4 h-4" />;
    }
    return sortDirection === "asc" ? 
      <ArrowUp className="w-4 h-4" /> : 
      <ArrowDown className="w-4 h-4" />;
  };

  if (incidents.length === 0) {
    return (
      <div className="dashboard-card p-12 text-center">
        <p className="text-muted-foreground text-lg">No incidents found matching your filters.</p>
        <p className="text-sm text-muted-foreground mt-2">Try adjusting your search criteria.</p>
      </div>
    );
  }

  return (
    <div className="dashboard-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-border bg-muted/50">
            <tr>
              <th className="text-left p-4 font-semibold text-foreground">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 font-semibold hover:bg-transparent"
                  onClick={() => handleSort("id")}
                >
                  ID <SortIcon field="id" />
                </Button>
              </th>
              <th className="text-left p-4 font-semibold text-foreground min-w-[200px]">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 font-semibold hover:bg-transparent"
                  onClick={() => handleSort("title")}
                >
                  Title <SortIcon field="title" />
                </Button>
              </th>
              <th className="text-left p-4 font-semibold text-foreground">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 font-semibold hover:bg-transparent"
                  onClick={() => handleSort("category")}
                >
                  Category <SortIcon field="category" />
                </Button>
              </th>
              <th className="text-left p-4 font-semibold text-foreground">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 font-semibold hover:bg-transparent"
                  onClick={() => handleSort("status")}
                >
                  Status <SortIcon field="status" />
                </Button>
              </th>
              <th className="text-left p-4 font-semibold text-foreground">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 font-semibold hover:bg-transparent"
                  onClick={() => handleSort("priority")}
                >
                  Priority <SortIcon field="priority" />
                </Button>
              </th>
              <th className="text-left p-4 font-semibold text-foreground">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 font-semibold hover:bg-transparent"
                  onClick={() => handleSort("assignedTo")}
                >
                  Assignee <SortIcon field="assignedTo" />
                </Button>
              </th>
              <th className="text-left p-4 font-semibold text-foreground">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 font-semibold hover:bg-transparent"
                  onClick={() => handleSort("createdAt")}
                >
                  Created <SortIcon field="createdAt" />
                </Button>
              </th>
              <th className="text-right p-4 font-semibold text-foreground w-16">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedIncidents.map((incident, index) => (
              <tr 
                key={incident.id} 
                className={`border-b border-border hover:bg-muted/30 transition-colors ${
                  index % 2 === 0 ? "bg-background" : "bg-muted/10"
                }`}
              >
                <td className="p-4">
                  <span className="font-mono text-sm text-primary font-medium">
                    {incident.id}
                  </span>
                </td>
                <td className="p-4">
                  <div className="font-medium text-foreground">{incident.title}</div>
                </td>
                <td className="p-4">
                  <span className="text-sm text-muted-foreground">{incident.category}</span>
                </td>
                <td className="p-4">
                  <Badge className={`${getStatusColor(incident.status)} capitalize`}>
                    {incident.status.replace("-", " ")}
                  </Badge>
                </td>
                <td className="p-4">
                  <Badge className={`${getPriorityColor(incident.priority)} capitalize`}>
                    {incident.priority}
                  </Badge>
                </td>
                <td className="p-4">
                  <span className="text-sm text-foreground">
                    {incident.assignedTo || "Unassigned"}
                  </span>
                </td>
                <td className="p-4">
                  <span className="text-sm text-muted-foreground">
                    {formatDate(incident.createdAt)}
                  </span>
                  {incident.resolvedAt && (
                    <div className="text-xs text-success">
                      Resolved: {formatDate(incident.resolvedAt)}
                    </div>
                  )}
                </td>
                <td className="p-4 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Incident
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}