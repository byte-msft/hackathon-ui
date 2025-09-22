import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

const data = [
  { category: "TX Errors", value: 143 },
  { category: "RX Errors", value: 87 },
  { category: "Retransmits", value: 234 },
  { category: "CRC Errors", value: 23 },
  { category: "Frame Errors", value: 45 }
];

export function ErrorsByTypeChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
        <XAxis 
          dataKey="category" 
          stroke="var(--ink-600)"
          fontSize={12}
          angle={-45}
          textAnchor="end"
          height={80}
        />
        <YAxis 
          stroke="var(--ink-600)"
          fontSize={12}
          label={{ value: 'Count', angle: -90, position: 'insideLeft' }}
        />
        <Bar dataKey="value" fill="var(--danger)" />
      </BarChart>
    </ResponsiveContainer>
  );
}