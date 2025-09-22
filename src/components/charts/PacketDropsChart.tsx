import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine } from "recharts";

const data = [
  { time: "09:00", drops: 45 },
  { time: "09:05", drops: 52 },
  { time: "09:10", drops: 38 },
  { time: "09:15", drops: 67 },
  { time: "09:20", drops: 55 },
  { time: "09:25", drops: 71 },
  { time: "09:30", drops: 48 }
];

export function PacketDropsChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
        <XAxis 
          dataKey="time" 
          stroke="var(--ink-600)"
          fontSize={12}
        />
        <YAxis 
          stroke="var(--ink-600)"
          fontSize={12}
          label={{ value: 'Drops/sec', angle: -90, position: 'insideLeft' }}
        />
        <ReferenceLine y={60} stroke="var(--danger)" strokeDasharray="5 5" />
        <Area 
          type="monotone" 
          dataKey="drops" 
          stroke="var(--danger)" 
          fill="var(--danger)"
          fillOpacity={0.3}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}