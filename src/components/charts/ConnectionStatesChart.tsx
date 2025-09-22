import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

const data = [
  { time: "09:00", ESTABLISHED: 1240, SYN_SENT: 23, TIME_WAIT: 167 },
  { time: "09:05", ESTABLISHED: 1285, SYN_SENT: 18, TIME_WAIT: 143 },
  { time: "09:10", ESTABLISHED: 1198, SYN_SENT: 31, TIME_WAIT: 189 },
  { time: "09:15", ESTABLISHED: 1356, SYN_SENT: 27, TIME_WAIT: 201 },
  { time: "09:20", ESTABLISHED: 1423, SYN_SENT: 15, TIME_WAIT: 156 },
  { time: "09:25", ESTABLISHED: 1387, SYN_SENT: 22, TIME_WAIT: 178 }
];

export function ConnectionStatesChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
        <XAxis 
          dataKey="time" 
          stroke="var(--ink-600)"
          fontSize={12}
        />
        <YAxis 
          stroke="var(--ink-600)"
          fontSize={12}
          label={{ value: 'Connections', angle: -90, position: 'insideLeft' }}
        />
        <Bar dataKey="ESTABLISHED" stackId="a" fill="var(--success)" />
        <Bar dataKey="SYN_SENT" stackId="a" fill="var(--warning)" />
        <Bar dataKey="TIME_WAIT" stackId="a" fill="var(--ink-600)" />
      </BarChart>
    </ResponsiveContainer>
  );
}