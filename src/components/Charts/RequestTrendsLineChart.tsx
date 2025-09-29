/*
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { date: 'Week 1', newRequests: 24, resolvedRequests: 18 },
  { date: 'Week 2', newRequests: 31, resolvedRequests: 22 },
  { date: 'Week 3', newRequests: 28, resolvedRequests: 35 },
  { date: 'Week 4', newRequests: 42, resolvedRequests: 28 },
  { date: 'Week 5', newRequests: 35, resolvedRequests: 41 },
  { date: 'Week 6', newRequests: 38, resolvedRequests: 45 },
  { date: 'Week 7', newRequests: 29, resolvedRequests: 38 },
  { date: 'Week 8', newRequests: 45, resolvedRequests: 42 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-4 shadow-chart">
        <p className="font-semibold text-card-foreground mb-2">{label}</p>
        {payload.map((item: any, index: number) => (
          <div key={index} className="flex items-center justify-between gap-4 mb-1">
            <div className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-muted-foreground">
                {item.name}:
              </span>
            </div>
            <span className="font-medium text-foreground">{item.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const CustomDot = (props: any) => {
  const { cx, cy, fill } = props;
  return (
    <circle 
      cx={cx} 
      cy={cy} 
      r={4} 
      fill={fill} 
      stroke="#fff" 
      strokeWidth={2} 
      className="hover:r-6 transition-all duration-200"
    />
  );
};

export function RequestTrendsLineChart() {
  return (
    <div className="chart-container">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">Request Trends Over Time</h3>
        <p className="text-sm text-muted-foreground">Weekly comparison of new vs resolved requests</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
            <XAxis 
              dataKey="date" 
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
            <Line 
              type="monotone" 
              dataKey="newRequests" 
              name="New Requests"
              stroke="hsl(217, 91%, 60%)" 
              strokeWidth={3}
              dot={<CustomDot />}
              activeDot={{ r: 6, stroke: 'hsl(217, 91%, 60%)', strokeWidth: 2, fill: '#fff' }}
            />
            <Line 
              type="monotone" 
              dataKey="resolvedRequests" 
              name="Resolved Requests"
              stroke="hsl(142, 76%, 36%)" 
              strokeWidth={3}
              dot={<CustomDot />}
              activeDot={{ r: 6, stroke: 'hsl(142, 76%, 36%)', strokeWidth: 2, fill: '#fff' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
*/

import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { apiService, TrendData } from '@/services/api'; // adjust path if needed

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-4 shadow-chart">
        <p className="font-semibold text-card-foreground mb-2">{label}</p>
        {payload.map((item: any, index: number) => (
          <div key={index} className="flex items-center justify-between gap-4 mb-1">
            <div className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-muted-foreground">
                {item.name}:
              </span>
            </div>
            <span className="font-medium text-foreground">{item.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const CustomDot = (props: any) => {
  const { cx, cy, fill } = props;
  return (
    <circle 
      cx={cx} 
      cy={cy} 
      r={4} 
      fill={fill} 
      stroke="#fff" 
      strokeWidth={2} 
      className="hover:r-6 transition-all duration-200"
    />
  );
};

export function RequestTrendsLineChart() {
  const [data, setData] = useState<TrendData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiService.getTrendData()
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching trend data:", err);
        setError("Failed to load data");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-muted-foreground">Loading chart...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="chart-container">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">Request Trends Over Time</h3>
        <p className="text-sm text-muted-foreground">Weekly comparison of new vs resolved requests</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
            <XAxis 
              dataKey="date" 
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
            <Line 
              type="monotone" 
              dataKey="newRequests" 
              name="New Requests"
              stroke="hsl(217, 91%, 60%)" 
              strokeWidth={3}
              dot={<CustomDot />}
              activeDot={{ r: 6, stroke: 'hsl(217, 91%, 60%)', strokeWidth: 2, fill: '#fff' }}
            />
            <Line 
              type="monotone" 
              dataKey="resolvedRequests" 
              name="Resolved Requests"
              stroke="hsl(142, 76%, 36%)" 
              strokeWidth={3}
              dot={<CustomDot />}
              activeDot={{ r: 6, stroke: 'hsl(142, 76%, 36%)', strokeWidth: 2, fill: '#fff' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
