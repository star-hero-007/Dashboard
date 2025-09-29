import { useState, useEffect, useMemo } from "react";
import { DashboardLayout } from "@/components/Layout/DashboardLayout";
import { IncidentFilters } from "@/components/Incidents/IncidentFilters";
import { IncidentTable } from "@/components/Incidents/IncidentTable";
import { ServiceRequest, fetchIncidents } from "@/services/api";  // ✅ API call

export interface IncidentFilters {
  category: string;
  status: string;
  priority: string;
  assignedTo: string;
  dateRange: string;
  searchTerm: string;
}

export default function Incidents() {
  const [filters, setFilters] = useState<IncidentFilters>({
    category: "all",
    status: "all", 
    priority: "all",
    assignedTo: "all",
    dateRange: "all",
    searchTerm: ""
  });

  const [incidents, setIncidents] = useState<ServiceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch incidents from Flask API
  useEffect(() => {
    async function loadIncidents() {
      try {
        setLoading(true);
        const data = await fetchIncidents(); // calls Flask /incidents
        setIncidents(data);
        setError(null);
      } catch (err) {
        console.error("Error fetching incidents:", err);
        setError("Failed to load incidents. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    loadIncidents();
  }, []);

  // Filter incidents
  const filteredIncidents = useMemo(() => {
    return incidents.filter(incident => {
      const matchesCategory = filters.category === "all" || incident.category === filters.category;
      const matchesStatus = filters.status === "all" || incident.status === filters.status;
      const matchesPriority = filters.priority === "all" || incident.priority === filters.priority;
      const matchesAssignee = filters.assignedTo === "all" || incident.assignedTo === filters.assignedTo;
      const matchesSearch = filters.searchTerm === "" || 
        incident.title.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        incident.id.toLowerCase().includes(filters.searchTerm.toLowerCase());

      // Date range filtering
      let matchesDateRange = true;
      if (filters.dateRange !== "all") {
        const createdDate = new Date(incident.createdAt);
        const now = new Date();
        const daysAgo = parseInt(filters.dateRange);
        const cutoffDate = new Date(now.getTime() - (daysAgo * 24 * 60 * 60 * 1000));
        matchesDateRange = createdDate >= cutoffDate;
      }

      return matchesCategory && matchesStatus && matchesPriority && 
             matchesAssignee && matchesSearch && matchesDateRange;
    });
  }, [filters, incidents]);

  // Filter options (categories, assignees)
  const filterOptions = useMemo(() => {
    const categories = [...new Set(incidents.map(i => i.category))];
    const assignees = [...new Set(incidents.map(i => i.assignedTo).filter(Boolean))];
    
    return {
      categories: categories.map(cat => ({ value: cat, label: cat })),
      assignees: assignees.map(assignee => ({ value: assignee!, label: assignee! }))
    };
  }, [incidents]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Service Request Incidents</h1>
          <p className="text-muted-foreground">
            View and manage all service request incidents with advanced filtering
          </p>
        </div>

        {/* Loading/Error */}
        {loading && <p className="text-muted-foreground">Loading incidents...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {!loading && !error && (
          <>
            {/* Filters */}
            <IncidentFilters
              filters={filters}
              onFiltersChange={setFilters}
              filterOptions={filterOptions}
            />

            {/* Results Summary */}
            <div className="dashboard-card p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <p className="text-sm text-muted-foreground">
                    Showing <span className="font-semibold text-foreground">{filteredIncidents.length}</span> of{" "}
                    <span className="font-semibold text-foreground">{incidents.length}</span> incidents
                  </p>
                  {Object.values(filters).some(f => f !== "all" && f !== "") && (
                    <button
                      onClick={() => setFilters({
                        category: "all",
                        status: "all",
                        priority: "all", 
                        assignedTo: "all",
                        dateRange: "all",
                        searchTerm: ""
                      })}
                      className="text-sm text-primary hover:text-primary-glow transition-colors"
                    >
                      Clear all filters
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Incidents Table */}
            <IncidentTable incidents={filteredIncidents} />
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
