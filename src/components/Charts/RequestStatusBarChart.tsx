/*
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Jan', resolved: 120, pending: 45, inProgress: 23 },
  { month: 'Feb', resolved: 98, pending: 52, inProgress: 31 },
  { month: 'Mar', resolved: 145, pending: 38, inProgress: 19 },
  { month: 'Apr', resolved: 132, pending: 43, inProgress: 27 },
  { month: 'May', resolved: 156, pending: 35, inProgress: 15 },
  { month: 'Jun', resolved: 178, pending: 29, inProgress: 12 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const total = payload.reduce((sum: number, item: any) => sum + item.value, 0);
    
    return (
      <div className="bg-card border border-border rounded-lg p-4 shadow-chart">
        <p className="font-semibold text-card-foreground mb-2">{label}</p>
        {payload.map((item: any, index: number) => (
          <div key={index} className="flex items-center justify-between gap-4 mb-1">
            <div className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-sm" 
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-muted-foreground capitalize">
                {item.dataKey}:
              </span>
            </div>
            <span className="font-medium text-foreground">{item.value}</span>
          </div>
        ))}
        <div className="border-t border-border pt-2 mt-2">
          <div className="flex justify-between">
            <span className="text-sm font-medium text-muted-foreground">Total:</span>
            <span className="font-semibold text-primary">{total}</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export function RequestStatusBarChart() {
  return (
    <div className="chart-container">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">Request Status by Month</h3>
        <p className="text-sm text-muted-foreground">Tracking resolution progress over time</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
            <XAxis 
              dataKey="month" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: '14px' }} />
            <Bar 
              dataKey="resolved" 
              name="Resolved"
              fill="hsl(142, 76%, 36%)" 
              radius={[2, 2, 0, 0]}
            />
            <Bar 
              dataKey="inProgress" 
              name="In Progress"
              fill="hsl(38, 92%, 50%)" 
              radius={[2, 2, 0, 0]}
            />
            <Bar 
              dataKey="pending" 
              name="Pending"
              fill="hsl(0, 84%, 60%)" 
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
*/

import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { apiService, StatusData } from '@/services/api';  // <-- parent dir

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const total = payload.reduce((sum: number, item: any) => sum + item.value, 0);
    
    return (
      <div className="bg-card border border-border rounded-lg p-4 shadow-chart">
        <p className="font-semibold text-card-foreground mb-2">{label}</p>
        {payload.map((item: any, index: number) => (
          <div key={index} className="flex items-center justify-between gap-4 mb-1">
            <div className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-sm" 
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-muted-foreground capitalize">
                {item.dataKey}:
              </span>
            </div>
            <span className="font-medium text-foreground">{item.value}</span>
          </div>
        ))}
        <div className="border-t border-border pt-2 mt-2">
          <div className="flex justify-between">
            <span className="text-sm font-medium text-muted-foreground">Total:</span>
            <span className="font-semibold text-primary">{total}</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export function RequestStatusBarChart() {
  const [data, setData] = useState<StatusData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiService.getStatusData()
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching status data:", err);
        setError("Failed to load data");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-muted-foreground">Loading chart...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="chart-container">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">Request Status by Month</h3>
        <p className="text-sm text-muted-foreground">Tracking resolution progress over time</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
            <XAxis 
              dataKey="month" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: '14px' }} />
            <Bar dataKey="resolved" name="Resolved" fill="hsl(142, 76%, 36%)" radius={[2, 2, 0, 0]} />
            <Bar dataKey="inProgress" name="In Progress" fill="hsl(38, 92%, 50%)" radius={[2, 2, 0, 0]} />
            <Bar dataKey="pending" name="Pending" fill="hsl(0, 84%, 60%)" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
