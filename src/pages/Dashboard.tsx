import { DashboardLayout } from "@/components/Layout/DashboardLayout";
import { DashboardStats } from "@/components/Dashboard/DashboardStats";
import { DashboardFilters } from "@/components/Dashboard/DashboardFilters";
import { ServiceCategoryPieChart } from "@/components/Charts/ServiceCategoryPieChart";
import { RequestStatusBarChart } from "@/components/Charts/RequestStatusBarChart";
import { RequestTrendsLineChart } from "@/components/Charts/RequestTrendsLineChart";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Service Request Dashboard</h1>
          <p className="text-muted-foreground">
            Monitor and analyze service request trends across your organization
          </p>
        </div>

        {/* Filters */}
        <DashboardFilters />

        {/* Key Statistics */}
        <DashboardStats />

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pie Chart - Service Categories */}
          <div className="lg:col-span-1">
            <ServiceCategoryPieChart />
          </div>

          {/* Line Chart - Trends */}
          <div className="lg:col-span-1">
            <RequestTrendsLineChart />
          </div>

          {/* Bar Chart - Status by Month */}
          <div className="lg:col-span-2">
            <RequestStatusBarChart />
          </div>
        </div>

        {/* Additional Information */}
        <div className="dashboard-card p-6 mt-8">
          <h3 className="text-lg font-semibold text-foreground mb-3">Quick Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
              <p className="font-medium text-primary mb-1">Highest Volume</p>
              <p className="text-muted-foreground">IT Support leads with 35% of all requests</p>
            </div>
            <div className="p-4 bg-success/5 rounded-lg border border-success/20">
              <p className="font-medium text-success mb-1">Resolution Rate</p>
              <p className="text-muted-foreground">71% of requests resolved successfully</p>
            </div>
            <div className="p-4 bg-warning/5 rounded-lg border border-warning/20">
              <p className="font-medium text-warning mb-1">Response Time</p>
              <p className="text-muted-foreground">Average response time: 2.4 hours</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}