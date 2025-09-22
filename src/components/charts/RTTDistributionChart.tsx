import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { bucket: '<5ms', count: 156, percentile: 'p50' },
  { bucket: '5-10ms', count: 234, percentile: 'p75' },
  { bucket: '10-20ms', count: 189, percentile: 'p90' },
  { bucket: '20-50ms', count: 67, percentile: 'p95' },
  { bucket: '50-100ms', count: 23, percentile: 'p99' },
  { bucket: '>100ms', count: 8, percentile: 'p99.9' },
];

export function RTTDistributionChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
        <XAxis 
          dataKey="bucket" 
          stroke="var(--ink-600)"
          fontSize={10}
          angle={-45}
          textAnchor="end"
          height={60}
        />
        <YAxis 
          stroke="var(--ink-600)"
          fontSize={10}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'var(--surface)', 
            border: '1px solid var(--border-color)',
            fontSize: '10px'
          }}
          formatter={(value, name) => [`${value} connections`, 'Count']}
        />
        <Bar dataKey="count" fill="var(--brand)" name="Connection Count" />
      </BarChart>
    </ResponsiveContainer>
  );
}