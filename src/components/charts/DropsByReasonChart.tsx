import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const data = [
  { time: '14:20', buffer: 45, checksum: 12, no_route: 8, rate_limit: 23 },
  { time: '14:21', buffer: 52, checksum: 9, no_route: 6, rate_limit: 31 },
  { time: '14:22', buffer: 38, checksum: 15, no_route: 12, rate_limit: 18 },
  { time: '14:23', buffer: 61, checksum: 7, no_route: 4, rate_limit: 28 },
  { time: '14:24', buffer: 47, checksum: 11, no_route: 9, rate_limit: 25 },
];

export function DropsByReasonChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
        <XAxis 
          dataKey="time" 
          stroke="var(--ink-600)"
          fontSize={10}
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
        />
        <Legend fontSize={10} />
        <Bar dataKey="buffer" stackId="a" fill="var(--danger)" name="Buffer Overflow" />
        <Bar dataKey="checksum" stackId="a" fill="var(--warning)" name="Checksum Error" />
        <Bar dataKey="no_route" stackId="a" fill="var(--chart-4)" name="No Route" />
        <Bar dataKey="rate_limit" stackId="a" fill="var(--chart-5)" name="Rate Limit" />
      </BarChart>
    </ResponsiveContainer>
  );
}