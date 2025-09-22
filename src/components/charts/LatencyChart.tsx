import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

const data = [
  { time: "09:00", p50: 12, p95: 28 },
  { time: "09:05", p50: 15, p95: 32 },
  { time: "09:10", p50: 11, p95: 25 },
  { time: "09:15", p50: 18, p95: 38 },
  { time: "09:20", p50: 14, p95: 30 },
  { time: "09:25", p50: 16, p95: 35 },
  { time: "09:30", p50: 13, p95: 27 }
];

export function LatencyChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
        <XAxis 
          dataKey="time" 
          stroke="var(--ink-600)"
          fontSize={12}
        />
        <YAxis 
          stroke="var(--ink-600)"
          fontSize={12}
          label={{ value: 'Latency (ms)', angle: -90, position: 'insideLeft' }}
        />
        <Line 
          type="monotone" 
          dataKey="p50" 
          stroke="var(--brand)" 
          strokeWidth={2}
          dot={false}
        />
        <Line 
          type="monotone" 
          dataKey="p95" 
          stroke="var(--warning)" 
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}