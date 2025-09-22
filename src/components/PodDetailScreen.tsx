import { Home, ChevronRight, Server, Container, Activity, Network, TrendingUp } from "lucide-react";
import { KpiTile } from "./KpiTile";
import { ChartCard } from "./ChartCard";
import { DataTable } from "./DataTable";
import { InfoCard } from "./InfoCard";
import { LatencyChart } from "./charts/LatencyChart";
import { ConnectionStatesChart } from "./charts/ConnectionStatesChart";
import { DropsByReasonChart } from "./charts/DropsByReasonChart";
import { ConnectionRateChart } from "./charts/ConnectionRateChart";
import { SourceChip } from "./SourceChip";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

interface PodDetailScreenProps {
  podName: string;
  namespace: string;
  nodeName: string;
  onNavigateHome: () => void;
  onNavigateToNode: (nodeId: string) => void;
}

export function PodDetailScreen({ 
  podName, 
  namespace, 
  nodeName,
  onNavigateHome,
  onNavigateToNode 
}: PodDetailScreenProps) {
  
  const breadcrumbs = [
    { label: "Home", onClick: onNavigateHome },
    { label: "mcp-k8s-prod", onClick: () => {} },
    { label: nodeName, onClick: () => onNavigateToNode(nodeName) },
    { label: `ns/${namespace}`, onClick: () => {} },
    { label: podName, onClick: () => {} }
  ];

  const topEndpointsData = [
    { endpoint: "api.payment.svc.cluster.local:8080", avgLatency: "12ms", errors: 3, bytes: "2.1MB" },
    { endpoint: "checkout-db.payment.svc.cluster.local:5432", avgLatency: "8ms", errors: 0, bytes: "1.8MB" },
    { endpoint: "redis.cache.svc.cluster.local:6379", avgLatency: "2ms", errors: 1, bytes: "856KB" },
    { endpoint: "auth.security.svc.cluster.local:8443", avgLatency: "18ms", errors: 5, bytes: "412KB" }
  ];

  const recentDropEventsData = [
    { time: "14:23:42", interface: "eth0", reason: "Buffer overflow", count: 23 },
    { time: "14:22:15", interface: "eth0", reason: "Rate limit exceeded", count: 8 },
    { time: "14:21:03", interface: "eth1", reason: "Invalid checksum", count: 2 },
    { time: "14:19:47", interface: "eth0", reason: "Buffer overflow", count: 15 }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center space-x-2 text-sm">
        {breadcrumbs.map((crumb, index) => (
          <div key={index} className="flex items-center space-x-2">
            {index > 0 && <ChevronRight className="w-4 h-4 text-[color:var(--ink-600)]" />}
            <button
              onClick={crumb.onClick}
              className={`${
                index === breadcrumbs.length - 1 
                  ? 'text-[color:var(--ink-900)] font-medium' 
                  : 'text-[color:var(--brand)] hover:text-[color:var(--brand-600)]'
              } transition-colors`}
            >
              {crumb.label}
            </button>
          </div>
        ))}
      </div>

      {/* Pod Header */}
      <div className="flex items-center space-x-3">
        <Container className="w-6 h-6 text-[color:var(--brand)]" />
        <h1 className="text-2xl text-[color:var(--ink-900)]">{podName}</h1>
        <div className="px-2 py-1 bg-[color:var(--success)]/10 text-[color:var(--success)] rounded text-xs font-medium">
          Running
        </div>
      </div>

      {/* Summary Row - InfoCards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <InfoCard title="Node" status="healthy">
          <div className="space-y-1">
            <div className="flex items-center space-x-1">
              <SourceChip source="MCP" />
            </div>
            <button
              onClick={() => onNavigateToNode(nodeName)}
              className="text-[color:var(--brand)] hover:text-[color:var(--brand-600)] transition-colors"
            >
              {nodeName}
            </button>
          </div>
        </InfoCard>
        
        <InfoCard title="Container Count" status="healthy">
          <div className="space-y-1">
            <div className="flex items-center space-x-1">
              <SourceChip source="MCP" />
            </div>
            <div className="flex items-center space-x-2">
              <Container className="w-4 h-4 text-[color:var(--ink-600)]" />
              <span className="text-[color:var(--ink-900)]">3</span>
            </div>
          </div>
        </InfoCard>
        
        <InfoCard title="P95 Latency (ms)" status="warning">
          <div className="space-y-1">
            <div className="flex items-center space-x-1">
              <SourceChip source="CONN" />
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-[color:var(--warning)]" />
              <span className="text-[color:var(--ink-900)]">24ms</span>
            </div>
          </div>
        </InfoCard>
        
        <InfoCard title="Packet Drops (last 5m)" status="healthy">
          <div className="space-y-1">
            <div className="flex items-center space-x-1">
              <SourceChip source="DROP" />
            </div>
            <div className="flex items-center space-x-2">
              <Activity className="w-4 h-4 text-[color:var(--success)]" />
              <span className="text-[color:var(--ink-900)]">0.2%</span>
            </div>
          </div>
        </InfoCard>
        
        <InfoCard title="RX/TX Errors" status="healthy">
          <div className="space-y-1">
            <div className="flex items-center space-x-1">
              <SourceChip source="DROP" />
            </div>
            <div className="flex items-center space-x-2">
              <Network className="w-4 h-4 text-[color:var(--ink-600)]" />
              <span className="text-[color:var(--ink-900)]">12 / 8</span>
            </div>
          </div>
        </InfoCard>
      </div>

      {/* Charts Row - First Set */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Latency & Drops"
          source="CONN"
          tooltip="Combined latency tracking and packet drop rate for this pod"
          legend={[
            { label: "Latency (ms)", color: "var(--brand)" },
            { label: "Drop Rate (%)", color: "var(--danger)" }
          ]}
        >
          <LatencyChart />
        </ChartCard>
        
        <ChartCard
          title="Connection Summary (Pod)"
          source="CONN"
          tooltip="TCP connection states and failure summary for this pod"
          legend={[
            { label: "Established", color: "var(--success)" },
            { label: "Failed", color: "var(--danger)" },
            { label: "Retransmits", color: "var(--warning)" }
          ]}
        >
          <ConnectionStatesChart />
        </ChartCard>
      </div>

      {/* Charts Row - Second Set */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Drops by Reason (Pod)"
          source="DROP"
          tooltip="Packet drops for this pod categorized by failure reason"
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
          title="Retransmits over Time (Pod)"
          source="DROP"
          tooltip="Packet retransmission rate over time for this pod"
          legend={[
            { label: "Retransmits/sec", color: "var(--warning)" }
          ]}
        >
          <ConnectionRateChart />
        </ChartCard>
      </div>

      {/* Data Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DataTable
          title="Top Endpoints / Paths"
          columns={[
            { key: "endpoint", label: "Remote Service" },
            { key: "avgLatency", label: "Avg Latency", sortable: true },
            { key: "errors", label: "Errors", sortable: true },
            { key: "bytes", label: "Bytes", sortable: true }
          ]}
          data={topEndpointsData}
        />
        
        <Card className="border border-[color:var(--border-color)] p-4 shadow-sm">
          <div className="mb-4 flex items-center space-x-3">
            <h3 className="font-semibold text-[color:var(--ink-900)]">Recent Drop Events</h3>
            <SourceChip source="DROP" />
          </div>
          <div className="space-y-3">
            {recentDropEventsData.map((event, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-[color:var(--border-color)] last:border-b-0">
                <div className="flex items-center space-x-3">
                  <span className="text-xs text-[color:var(--ink-600)] font-mono">{event.time}</span>
                  <span className="text-xs text-[color:var(--ink-900)]">{event.interface}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-xs text-[color:var(--ink-600)]">{event.reason}</span>
                  <span className="text-xs font-medium text-[color:var(--danger)]">{event.count}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Insights & Actions Panel */}
      <Card className="border border-[color:var(--border-color)] p-6 shadow-sm">
        <h3 className="font-semibold text-[color:var(--ink-900)] mb-4 flex items-center space-x-2">
          <Activity className="w-5 h-5 text-[color:var(--brand)]" />
          <span>Quick Insights & Actions</span>
        </h3>
        
        <div className="space-y-4">
          <div className="bg-[color:var(--muted-bg)] p-4 rounded-lg">
            <p className="text-sm text-[color:var(--ink-900)] mb-3">
              <strong>Analysis:</strong> Pod checkout-7d9f is experiencing elevated P95 latency (24ms vs 12ms baseline). 
              Primary bottleneck appears to be connections to auth.security.svc.cluster.local with 18ms average latency.
            </p>
            <p className="text-sm text-[color:var(--ink-600)] mb-3">
              <strong>Recommendations:</strong> Consider scaling the auth service or implementing connection pooling 
              to reduce authentication overhead.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Button variant="default" disabled>
              Scale Replicas
            </Button>
            <Button variant="outline" disabled>
              Restart Pod
            </Button>
            <Button variant="outline" disabled>
              View Logs
            </Button>
            <Button variant="outline" disabled>
              Debug Network
            </Button>
          </div>
        </div>
      </Card>

      {/* Scope Guardrail Footer */}
      <div className="border-t border-[color:var(--border-color)] pt-4">
        <p className="text-xs text-[color:var(--ink-600)] text-center">
          Only MCP Kubernetes, drop eBPF, and connection-summary eBPF metrics/events are used.
        </p>
      </div>
    </div>
  );
}