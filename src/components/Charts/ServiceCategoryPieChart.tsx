/*
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const data = [
  { name: 'IT Support', value: 35, color: 'hsl(217, 91%, 60%)' },
  { name: 'HR Services', value: 25, color: 'hsl(250, 85%, 60%)' },
  { name: 'Facilities', value: 20, color: 'hsl(270, 75%, 65%)' },
  { name: 'Finance', value: 12, color: 'hsl(142, 76%, 36%)' },
  { name: 'Legal', value: 8, color: 'hsl(38, 92%, 50%)' },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-chart">
        <p className="font-medium text-card-foreground">{data.name}</p>
        <p className="text-sm text-muted-foreground">
          Requests: <span className="font-semibold text-primary">{data.value}%</span>
        </p>
      </div>
    );
  }
  return null;
};

export function ServiceCategoryPieChart() {
  return (
    <div className="chart-container">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">Service Requests by Category</h3>
        <p className="text-sm text-muted-foreground">Distribution of requests across departments</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={120}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ fontSize: '14px' }}
              iconType="circle"
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
*/
import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { apiService, CategoryData } from '@/services/api'; // adjust path if needed

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-chart">
        <p className="font-medium text-card-foreground">{data.name}</p>
        <p className="text-sm text-muted-foreground">
          Requests: <span className="font-semibold text-primary">{data.value}</span>
        </p>
      </div>
    );
  }
  return null;
};

export function ServiceCategoryPieChart() {
  const [data, setData] = useState<CategoryData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiService.getCategoryData()
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching category data:", err);
        setError("Failed to load category data");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-muted-foreground">Loading chart...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="chart-container">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">Service Requests by Category</h3>
        <p className="text-sm text-muted-foreground">Distribution of requests across departments</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={120}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: '14px' }} iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
