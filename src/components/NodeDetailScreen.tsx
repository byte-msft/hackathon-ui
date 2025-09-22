import { ArrowLeft, Home, Server, Cpu, MemoryStick, Network, Activity } from "lucide-react";
import { KpiTile } from "./KpiTile";
import { ChartCard } from "./ChartCard";
import { DataTable } from "./DataTable";
import { InfoCard } from "./InfoCard";
import { LatencyChart } from "./charts/LatencyChart";
import { PacketDropsChart } from "./charts/PacketDropsChart";
import { DropsByReasonChart } from "./charts/DropsByReasonChart";
import { ConnectionStatesChart } from "./charts/ConnectionStatesChart";
import { ConnectionRateChart } from "./charts/ConnectionRateChart";
import { FailuresByPeerTable } from "./FailuresByPeerTable";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Card } from "./ui/card";

type NodeId = "node-01" | "node-02" | "node-03";

interface NodeDetailScreenProps {
  nodeName: NodeId;
  onNavigateHome: () => void;
  onNavigateToNode: (nodeId: NodeId) => void;
  onNavigateToPod?: (podData: any) => void;
}

const nodeDetailData = {
  "node-01": {
    status: "healthy" as const,
    cpuUsage: "68%",
    memoryUsage: "72%",
    uptime: "15d 8h 23m",
    containers: 45,
    networkInterfaces: [
      { interface: "eth0", status: "up", rxBytes: "2.1TB", txBytes: "1.8TB", errors: 21 },
      { interface: "eth1", status: "up", rxBytes: "856GB", txBytes: "742GB", errors: 3 }
    ],
    recentEvents: [
      { timestamp: "2 min ago", level: "info", message: "Pod nginx-deployment-7d5c6df8c5-x9k2p started successfully" },
      { timestamp: "5 min ago", level: "warning", message: "CPU usage spike detected (92%)" },
      { timestamp: "8 min ago", level: "info", message: "Network interface eth1 link up" }
    ],
    pods: [
      { pod: "checkout-7d9f", namespace: "payment", status: "Running", cpu: "45%", memory: "62%", p95Latency: "24ms", dropRate: "0.2%", retransmits: 12, errors: 3 },
      { pod: "worker-queue-3k7m9n-2b6c8", namespace: "processing", status: "Running", cpu: "32%", memory: "48%", p95Latency: "18ms", dropRate: "0.1%", retransmits: 8, errors: 1 },
      { pod: "redis-cache-abc123", namespace: "cache", status: "Running", cpu: "18%", memory: "35%", p95Latency: "12ms", dropRate: "0.05%", retransmits: 4, errors: 0 }
    ]
  },
  "node-02": {
    status: "healthy" as const,
    cpuUsage: "45%",
    memoryUsage: "58%",
    uptime: "22d 14h 07m",
    containers: 32,
    networkInterfaces: [
      { interface: "eth0", status: "up", rxBytes: "1.3TB", txBytes: "1.1TB", errors: 5 },
      { interface: "eth1", status: "up", rxBytes: "445GB", txBytes: "392GB", errors: 1 }
    ],
    recentEvents: [
      { timestamp: "1 min ago", level: "info", message: "Container health check passed" },
      { timestamp: "12 min ago", level: "info", message: "Pod api-server-6b8d7c9f5e-m3h7k restarted" },
      { timestamp: "18 min ago", level: "info", message: "Memory utilization stable at 58%" }
    ],
    pods: [
      { pod: "api-server-6b8d7c9f5e-m3h7k", namespace: "production", status: "Running", cpu: "28%", memory: "41%", p95Latency: "16ms", dropRate: "0.15%", retransmits: 6, errors: 2 },
      { pod: "load-balancer-xyz789", namespace: "default", status: "Running", cpu: "15%", memory: "22%", p95Latency: "8ms", dropRate: "0.05%", retransmits: 2, errors: 0 },
      { pod: "monitoring-agent-abc", namespace: "kube-system", status: "Pending", cpu: "0%", memory: "0%", p95Latency: "N/A", dropRate: "N/A", retransmits: 0, errors: 0 }
    ]
  },
  "node-03": {
    status: "warning" as const,
    cpuUsage: "87%",
    memoryUsage: "89%",
    uptime: "8d 3h 45m",
    containers: 52,
    networkInterfaces: [
      { interface: "eth0", status: "up", rxBytes: "3.2TB", txBytes: "2.9TB", errors: 45 },
      { interface: "eth1", status: "degraded", rxBytes: "1.2TB", txBytes: "1.1TB", errors: 23 }
    ],
    recentEvents: [
      { timestamp: "30s ago", level: "error", message: "High packet drop rate on eth0 (12.3%)" },
      { timestamp: "2 min ago", level: "warning", message: "Memory pressure threshold exceeded" },
      { timestamp: "4 min ago", level: "error", message: "Network interface eth1 performance degraded" }
    ],
    pods: [
      { pod: "nginx-deployment-7d5c6df8c5-x9k2p", namespace: "production", status: "Running", cpu: "72%", memory: "85%", p95Latency: "32ms", dropRate: "0.8%", retransmits: 23, errors: 8 },
      { pod: "database-replica-def456", namespace: "production", status: "CrashLoopBackOff", cpu: "5%", memory: "12%", p95Latency: "N/A", dropRate: "2.1%", retransmits: 45, errors: 15 },
      { pod: "monitoring-agent-ghi789", namespace: "kube-system", status: "Running", cpu: "8%", memory: "15%", p95Latency: "6ms", dropRate: "0.02%", retransmits: 1, errors: 0 },
      { pod: "log-collector-jkl012", namespace: "logging", status: "Terminating", cpu: "2%", memory: "8%", p95Latency: "N/A", dropRate: "N/A", retransmits: 0, errors: 0 }
    ]
  }
};

export function NodeDetailScreen({ nodeName, onNavigateHome, onNavigateToNode, onNavigateToPod }: NodeDetailScreenProps) {
  const nodeData = nodeDetailData[nodeName as keyof typeof nodeDetailData];

  if (!nodeData) {
    return (
      <div className="p-6">
        <div className="text-center">
          <h2 className="text-xl text-[color:var(--ink-900)] mb-4">Node not found</h2>
          <Button onClick={onNavigateHome} variant="default">
            <Home className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const statusColor = nodeData.status === 'healthy' ? 'var(--success)' : 
                     nodeData.status === 'warning' ? 'var(--warning)' : 'var(--danger)';

  const availableNodes: NodeId[] = ["node-01", "node-02", "node-03"];

  return (
    <div className="p-6 space-y-6">
      {/* Breadcrumb and Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <button
            onClick={onNavigateHome}
            className="flex items-center space-x-1 text-[color:var(--brand)] hover:text-[color:var(--brand-600)] transition-colors"
          >
            <Home className="w-4 h-4" />
            <span className="text-sm">Home</span>
          </button>
          <ArrowLeft className="w-4 h-4 text-[color:var(--ink-600)] rotate-180" />
          <span className="text-sm text-[color:var(--ink-600)]">Node Detail</span>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Server className="w-5 w-5 text-[color:var(--ink-600)]" />
            <Select value={nodeName} onValueChange={onNavigateToNode}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {availableNodes.map((node) => (
                  <SelectItem key={node} value={node}>
                    {node}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: statusColor }}
            />
          </div>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        <KpiTile
          title="CPU Usage"
          value={nodeData.cpuUsage}
          status={nodeData.status}
          tooltip={`Current CPU utilization for ${nodeName}`}
        />
        <KpiTile
          title="Memory Usage"
          value={nodeData.memoryUsage}
          status={nodeData.status}
          tooltip={`Current memory utilization for ${nodeName}`}
        />
        <KpiTile
          title="Uptime"
          value={nodeData.uptime}
          status="normal"
          tooltip={`Time since ${nodeName} was last restarted`}
        />
        <KpiTile
          title="Containers"
          value={nodeData.containers.toString()}
          status="normal"
          tooltip={`Total containers across all pods on ${nodeName}`}
        />
        <KpiTile
          title="Network Errors"
          value={nodeData.networkInterfaces.reduce((sum, iface) => sum + iface.errors, 0).toString()}
          status={nodeData.networkInterfaces.some(iface => iface.errors > 20) ? "warning" : "normal"}
          tooltip={`Total network errors across all interfaces on ${nodeName}`}
        />
      </div>

      {/* Charts Row - First Set */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title={`${nodeName} - CPU & Memory over Time`}
          source="MCP"
          tooltip="CPU and memory utilization trends for this node"
          legend={[
            { label: "CPU %", color: "var(--brand)" },
            { label: "Memory %", color: "var(--warning)" }
          ]}
        >
          <LatencyChart />
        </ChartCard>
        
        <ChartCard
          title={`${nodeName} - Network Activity`}
          source="MCP"
          tooltip="Network throughput metrics for this node"
          legend={[
            { label: "RX Bytes/sec", color: "var(--success)" },
            { label: "TX Bytes/sec", color: "var(--brand)" }
          ]}
        >
          <PacketDropsChart />
        </ChartCard>
      </div>

      {/* Charts Row - Second Set */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        <ChartCard
          title="Drops by Reason (Node)"
          source="DROP"
          tooltip="Packet drops on this node categorized by failure reason"
          legend={[
            { label: "Buffer Overflow", color: "var(--danger)" },
            { label: "Checksum Error", color: "var(--warning)" },
            { label: "No Route", color: "var(--chart-4)" },
            { label: "Rate Limit", color: "var(--chart-5)" }
          ]}
        >
          <DropsByReasonChart />
        </ChartCard>
        
        <ChartCard
          title="Interface Error Timeline"
          source="DROP"
          tooltip="RX/TX errors over time for node interfaces"
          legend={[
            { label: "RX Errors", color: "var(--danger)" },
            { label: "TX Errors", color: "var(--warning)" }
          ]}
        >
          <PacketDropsChart />
        </ChartCard>
        
        <ChartCard
          title="Connection State Timeline"
          source="CONN"
          tooltip="TCP connection states over time for this node"
          legend={[
            { label: "ESTABLISHED", color: "var(--success)" },
            { label: "SYN-SENT", color: "var(--warning)" },
            { label: "TIME_WAIT", color: "var(--ink-600)" }
          ]}
        >
          <ConnectionStatesChart />
        </ChartCard>
      </div>

      {/* Charts Row - Third Set */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        <Card className="border border-[color:var(--border-color)] p-6 shadow-sm">
          <div className="mb-4 flex items-center space-x-3">
            <h3 className="text-lg font-semibold text-[color:var(--ink-900)]">Failed Handshakes & Resets</h3>
            <div className="px-1 py-0 h-4 bg-[color:var(--success)]/10 text-[color:var(--success)] border-[color:var(--success)]/20 border rounded text-xs">CONN</div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-[color:var(--ink-600)]">SYN Failures</span>
              <span className="text-lg font-semibold text-[color:var(--danger)]">23</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-[color:var(--ink-600)]">Connection Resets</span>
              <span className="text-lg font-semibold text-[color:var(--warning)]">67</span>
            </div>
          </div>
        </Card>
        
        <FailuresByPeerTable
          title="Top Peers with Failures"
          source="CONN"
          tooltip="Connection failures grouped by remote peer for this node"
        />
        
        <ChartCard
          title="RTT per Peer"
          source="CONN"
          tooltip="Average latency to top connection peers from this node"
          legend={[
            { label: "Avg Latency (ms)", color: "var(--brand)" }
          ]}
        >
          <ConnectionRateChart />
        </ChartCard>
      </div>

      {/* Pods on this Node */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DataTable
          title={`Pods on ${nodeName} (${nodeData.pods.length} active)`}
          columns={[
            { key: "status", label: "Status" },
            { key: "namespace", label: "Namespace" },
            { key: "pod", label: "Pod Name" },
            { key: "cpu", label: "CPU", sortable: true },
            { key: "memory", label: "Memory", sortable: true },
            { key: "p95Latency", label: "P95 Latency", sortable: true },
            { key: "dropRate", label: "Drop Rate %", sortable: true },
            { key: "retransmits", label: "Retransmits", sortable: true },
            { key: "errors", label: "Errors", sortable: true }
          ]}
          data={nodeData.pods.map(pod => ({
            ...pod,
            status: <span 
              className={`px-2 py-1 rounded text-xs font-medium ${
                pod.status === 'Running' ? 'bg-[color:var(--success)]/10 text-[color:var(--success)] border border-[color:var(--success)]/20' :
                pod.status === 'CrashLoopBackOff' ? 'bg-[color:var(--danger)]/10 text-[color:var(--danger)] border border-[color:var(--danger)]/20' :
                'bg-[color:var(--warning)]/10 text-[color:var(--warning)] border border-[color:var(--warning)]/20'
              }`}
            >
              {pod.status}
            </span>
          }))}
          onRowClick={onNavigateToPod ? (row) => {
            const originalPod = nodeData.pods.find(p => p.pod === row.pod.toString());
            if (originalPod) {
              onNavigateToPod({
                pod: originalPod.pod,
                namespace: originalPod.namespace,
                node: nodeName
              });
            }
          } : undefined}
        />
      </div>

      {/* Info Cards Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Network Interfaces */}
        <div className="space-y-4">
          <h3 className="text-lg text-[color:var(--ink-900)]">Network Interfaces</h3>
          {nodeData.networkInterfaces.map((iface) => (
            <InfoCard
              key={iface.interface}
              title={iface.interface}
              status={iface.status === 'up' ? 'healthy' : iface.status === 'degraded' ? 'warning' : 'error'}
            >
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-[color:var(--ink-600)]">RX:</span>
                  <span className="text-[color:var(--ink-900)]">{iface.rxBytes}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[color:var(--ink-600)]">TX:</span>
                  <span className="text-[color:var(--ink-900)]">{iface.txBytes}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[color:var(--ink-600)]">Errors:</span>
                  <span className={`${iface.errors > 20 ? 'text-[color:var(--danger)]' : 'text-[color:var(--ink-900)]'}`}>
                    {iface.errors}
                  </span>
                </div>
              </div>
            </InfoCard>
          ))}
        </div>

        {/* System Info */}
        <InfoCard title="System Information" status="healthy">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Cpu className="w-4 h-4 text-[color:var(--ink-600)]" />
              <span className="text-[color:var(--ink-600)]">CPU:</span>
              <span className="text-[color:var(--ink-900)]">{nodeData.cpuUsage}</span>
            </div>
            <div className="flex items-center space-x-2">
              <MemoryStick className="w-4 h-4 text-[color:var(--ink-600)]" />
              <span className="text-[color:var(--ink-600)]">Memory:</span>
              <span className="text-[color:var(--ink-900)]">{nodeData.memoryUsage}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Activity className="w-4 h-4 text-[color:var(--ink-600)]" />
              <span className="text-[color:var(--ink-600)]">Status:</span>
              <span 
                className="capitalize"
                style={{ color: statusColor }}
              >
                {nodeData.status}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Network className="w-4 h-4 text-[color:var(--ink-600)]" />
              <span className="text-[color:var(--ink-600)]">Interfaces:</span>
              <span className="text-[color:var(--ink-900)]">{nodeData.networkInterfaces.length}</span>
            </div>
          </div>
        </InfoCard>

        {/* Recent Events */}
        <DataTable
          title="Recent Events"
          columns={[
            { key: "timestamp", label: "Time" },
            { key: "level", label: "Level" },
            { key: "message", label: "Message" }
          ]}
          data={nodeData.recentEvents.map(event => ({
            ...event,
            level: <span 
              className={`px-2 py-1 rounded text-xs ${
                event.level === 'error' ? 'bg-[color:var(--danger)]/10 text-[color:var(--danger)]' :
                event.level === 'warning' ? 'bg-[color:var(--warning)]/10 text-[color:var(--warning)]' :
                'bg-[color:var(--success)]/10 text-[color:var(--success)]'
              }`}
            >
              {event.level}
            </span>
          }))}
        />
      </div>

      {/* Scope Guardrail Footer */}
      <div className="border-t border-[color:var(--border-color)] pt-4">
        <p className="text-xs text-[color:var(--ink-600)] text-center">
          Scope: MCP Kubernetes, drop eBPF, connection-summary eBPF only.
        </p>
      </div>
    </div>
  );
}