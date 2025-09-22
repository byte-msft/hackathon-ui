import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { interface: 'eth0', rx_errors: 156, tx_errors: 89 },
  { interface: 'cni0', rx_errors: 134, tx_errors: 67 },
  { interface: 'eth1', rx_errors: 98, tx_errors: 45 },
  { interface: 'docker0', rx_errors: 67, tx_errors: 23 },
  { interface: 'lo', rx_errors: 12, tx_errors: 8 },
];

export function InterfaceErrorsChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="horizontal">
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
        <XAxis 
          type="number"
          stroke="var(--ink-600)"
          fontSize={10}
        />
        <YAxis 
          type="category"
          dataKey="interface" 
          stroke="var(--ink-600)"
          fontSize={10}
          width={60}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'var(--surface)', 
            border: '1px solid var(--border-color)',
            fontSize: '10px'
          }}
        />
        <Bar dataKey="rx_errors" fill="var(--danger)" name="RX Errors" />
        <Bar dataKey="tx_errors" fill="var(--warning)" name="TX Errors" />
      </BarChart>
    </ResponsiveContainer>
  );
}