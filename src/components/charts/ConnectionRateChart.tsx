import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const data = [
  { time: '14:20', opens: 245, closes: 198 },
  { time: '14:21', opens: 278, closes: 231 },
  { time: '14:22', opens: 192, closes: 167 },
  { time: '14:23', opens: 312, closes: 289 },
  { time: '14:24', opens: 267, closes: 234 },
  { time: '14:25', opens: 298, closes: 256 },
];

export function ConnectionRateChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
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
        <Line 
          type="monotone" 
          dataKey="opens" 
          stroke="var(--success)" 
          strokeWidth={2}
          name="Opens/min"
          dot={{ r: 3 }}
        />
        <Line 
          type="monotone" 
          dataKey="closes" 
          stroke="var(--brand)" 
          strokeWidth={2}
          name="Closes/min"
          dot={{ r: 3 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}