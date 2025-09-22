import { useState } from "react";
import { AppHeader } from "./components/AppHeader";
import { NodeTile } from "./components/NodeTile";
import { ChatDock } from "./components/ChatDock";
import { NodeDetailScreen } from "./components/NodeDetailScreen";
import { PodDetailScreen } from "./components/PodDetailScreen";
import { KeyFindings } from "./components/KeyFindings";

type Screen =
  | "home"
  | "node-detail"
  | "pod-detail"
  | "pod-nginx"
  | "pod-api-server"
  | "pod-worker-queue";
type NodeId = "node-01" | "node-02" | "node-03";
type PodId =
  | "checkout-7d9f"
  | "nginx-deployment-7d5c6df8c5-x9k2p"
  | "api-server-6b8d7c9f5e-m3h7k"
  | "worker-queue-3k7m9n-2b6c8";

type FindingSeverity = "info" | "warning" | "error" | "success";
type FindingCategory = "performance" | "network" | "security" | "resource" | "connection";

interface Finding {
  id: string;
  title: string;
  description: string;
  severity: FindingSeverity;
  category: FindingCategory;
  source: "MCP" | "DROP" | "CONN";
  timestamp: string;
  affectedNodes?: string[];
  metrics?: {
    label: string;
    value: string;
    trend?: "up" | "down" | "stable";
  }[];
}



// Function to determine node status based on CPU and memory thresholds
const getNodeStatus = (cpuUsage: string, memoryUsage: string, nodeName?: string): "healthy" | "warning" | "error" | "sustained" => {
  const cpu = parseInt(cpuUsage.replace('%', ''));
  const memory = parseInt(memoryUsage.replace('%', ''));
  
  // Brown: sustained high usage (example: node-07 and node-12 have been running high for extended periods)
  if ((nodeName === "node-07" || nodeName === "node-12") && (cpu >= 75 && memory >= 80)) {
    return "sustained";
  }
  
  // Red: CPU or memory > 85%
  if (cpu > 85 || memory > 85) {
    return "error";
  }
  // Orange: CPU or memory 70-85%
  if (cpu >= 70 || memory >= 70) {
    return "warning";
  }
  // Green: CPU & memory < 70%
  return "healthy";
};

const nodesData = [
  {
    name: "node-01",
    cpuUsage: "68%",
    memoryUsage: "72%",
  },
  {
    name: "node-02", 
    cpuUsage: "45%",
    memoryUsage: "58%",
  },
  {
    name: "node-03",
    cpuUsage: "87%",
    memoryUsage: "89%",
  },
  {
    name: "node-04",
    cpuUsage: "52%",
    memoryUsage: "63%",
  },
  {
    name: "node-05",
    cpuUsage: "41%",
    memoryUsage: "55%",
  },
  {
    name: "node-06",
    cpuUsage: "59%",
    memoryUsage: "67%",
  },
  {
    name: "node-07",
    cpuUsage: "76%",
    memoryUsage: "81%",
  },
  {
    name: "node-08",
    cpuUsage: "48%",
    memoryUsage: "61%",
  },
  {
    name: "node-09",
    cpuUsage: "53%",
    memoryUsage: "58%",
  },
  {
    name: "node-10",
    cpuUsage: "95%",
    memoryUsage: "96%",
  },
  {
    name: "node-11",
    cpuUsage: "44%",
    memoryUsage: "52%",
  },
  {
    name: "node-12",
    cpuUsage: "92%",
    memoryUsage: "88%",
  },
].map(node => ({
  ...node,
  status: getNodeStatus(node.cpuUsage, node.memoryUsage, node.name)
}));

// Sample findings data - this would be updated by LLM responses
const initialFindings: Finding[] = [
  {
    id: "finding-1",
    title: "High Memory Pressure Detected",
    description: "Node-10 and Node-12 are experiencing sustained high memory usage above 85%, which may lead to pod evictions and performance degradation.",
    severity: "error",
    category: "resource",
    source: "MCP",
    timestamp: "2 min ago",
    affectedNodes: ["node-10", "node-12"],
    metrics: [
      { label: "Memory Usage", value: "96%", trend: "up" },
      { label: "Swap Usage", value: "45%", trend: "up" }
    ]
  },
  {
    id: "finding-2", 
    title: "Packet Drop Rate Anomaly",
    description: "Unusual spike in packet drops detected on eth0 interfaces across multiple nodes, potentially indicating network congestion or hardware issues.",
    severity: "warning",
    category: "network",
    source: "DROP",
    timestamp: "5 min ago",
    affectedNodes: ["node-03", "node-07", "node-10"],
    metrics: [
      { label: "Drop Rate", value: "12.3%", trend: "up" },
      { label: "Affected Interfaces", value: "6", trend: "stable" }
    ]
  },
  {
    id: "finding-3",
    title: "Connection State Optimization",
    description: "Healthy distribution of TCP connection states with minimal TIME_WAIT accumulation, indicating efficient connection handling.",
    severity: "success", 
    category: "connection",
    source: "CONN",
    timestamp: "8 min ago",
    metrics: [
      { label: "ESTABLISHED", value: "1,245", trend: "stable" },
      { label: "TIME_WAIT", value: "23", trend: "down" }
    ]
  }
];

export default function App() {
  const [isChatCollapsed, setIsChatCollapsed] = useState(false);
  const [currentScreen, setCurrentScreen] =
    useState<Screen>("home");
  const [selectedNodeId, setSelectedNodeId] =
    useState<NodeId>("node-01");
  const [selectedPodId, setSelectedPodId] =
    useState<PodId>("checkout-7d9f");
  const [findings, setFindings] = useState<Finding[]>(initialFindings);

  const handleNodeClick = (nodeName: string) => {
    if (
      nodeName === "node-01" ||
      nodeName === "node-02" ||
      nodeName === "node-03"
    ) {
      setSelectedNodeId(nodeName as NodeId);
      setCurrentScreen("node-detail");
    }
  };

  const handleNavigateHome = () => {
    setCurrentScreen("home");
  };

  const handleNavigateToNode = (nodeId: NodeId) => {
    setSelectedNodeId(nodeId);
    setCurrentScreen("node-detail");
  };

  const handleNavigateToPod = (podData: any) => {
    setSelectedPodId(podData.pod);

    // Set the appropriate node based on the pod data
    if (podData.node === "node-03") {
      setSelectedNodeId("node-03");
    } else if (podData.node === "node-02") {
      setSelectedNodeId("node-02");
    } else if (podData.node === "node-07") {
      // Since node-07 isn't in our NodeId type, default to node-01
      setSelectedNodeId("node-01");
    } else {
      setSelectedNodeId("node-01");
    }

    // Navigate to the appropriate screen based on pod
    switch (podData.pod) {
      case "checkout-7d9f":
        setCurrentScreen("pod-detail");
        break;
      case "nginx-deployment-7d5c6df8c5-x9k2p":
        setCurrentScreen("pod-nginx");
        break;
      case "api-server-6b8d7c9f5e-m3h7k":
        setCurrentScreen("pod-api-server");
        break;
      case "worker-queue-3k7m9n-2b6c8":
        setCurrentScreen("pod-worker-queue");
        break;
      default:
        setCurrentScreen("pod-detail");
    }
  };

  // Function to update findings from chat interactions
  const handleUpdateFindings = (newFindings: Finding[]) => {
    setFindings(newFindings);
  };

  // Function to add a new finding from chat (max 5 findings)
  const handleAddFinding = (finding: Finding) => {
    setFindings(prev => [finding, ...prev].slice(0, 5));
  };

  const renderMainContent = () => {
    if (currentScreen === "pod-detail") {
      return (
        <PodDetailScreen
          podName="checkout-7d9f"
          namespace="payment"
          nodeName={selectedNodeId}
          onNavigateHome={handleNavigateHome}
          onNavigateToNode={handleNavigateToNode}
        />
      );
    }

    if (currentScreen === "pod-nginx") {
      return (
        <PodDetailScreen
          podName="nginx-deployment-7d5c6df8c5-x9k2p"
          namespace="production"
          nodeName="node-03"
          onNavigateHome={handleNavigateHome}
          onNavigateToNode={handleNavigateToNode}
        />
      );
    }

    if (currentScreen === "pod-api-server") {
      return (
        <PodDetailScreen
          podName="api-server-6b8d7c9f5e-m3h7k"
          namespace="production"
          nodeName="node-02"
          onNavigateHome={handleNavigateHome}
          onNavigateToNode={handleNavigateToNode}
        />
      );
    }

    if (currentScreen === "pod-worker-queue") {
      return (
        <PodDetailScreen
          podName="worker-queue-3k7m9n-2b6c8"
          namespace="processing"
          nodeName={selectedNodeId}
          onNavigateHome={handleNavigateHome}
          onNavigateToNode={handleNavigateToNode}
        />
      );
    }

    if (currentScreen === "node-detail") {
      return (
        <NodeDetailScreen
          nodeName={selectedNodeId}
          onNavigateHome={handleNavigateHome}
          onNavigateToNode={handleNavigateToNode}
          onNavigateToPod={handleNavigateToPod}
        />
      );
    }

    return (
      <div className="mx-auto max-w-7xl p-6 space-y-8">
        {/* Cluster Nodes Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-[color:var(--ink-900)]">
              Cluster Nodes
            </h2>
            
            {/* Status Legend */}
            <div className="flex items-center space-x-6 text-xs text-[color:var(--ink-600)]">
              <div className="flex items-center space-x-2">
                <div className="h-3 w-3 rounded-full bg-[color:var(--success)]" />
                <span>Healthy (&lt;70%)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="h-3 w-3 rounded-full bg-[color:var(--warning)]" />
                <span>Warning (70-85%)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="h-3 w-3 rounded-full bg-[color:var(--danger)]" />
                <span>Critical (&gt;85%)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="h-3 w-3 rounded-full bg-amber-700" />
                <span>Sustained High</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {nodesData.map((node) => (
              <NodeTile
                key={node.name}
                name={node.name}
                status={node.status}
                cpuUsage={node.cpuUsage}
                memoryUsage={node.memoryUsage}
                onClick={() => handleNodeClick(node.name)}
              />
            ))}
          </div>
        </div>

        {/* Key Findings Section */}
        <KeyFindings findings={findings.slice(0, 5)} />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader
        onNavigateHome={handleNavigateHome}
        currentScreen={currentScreen}
      />

      <div className="flex h-[calc(100vh-80px)]">
        {/* Main Content */}
        <div
          className={`flex-1 overflow-auto ${isChatCollapsed ? "" : "pr-80"}`}
        >
          {renderMainContent()}
        </div>

        {/* Chat Dock */}
        {!isChatCollapsed && (
          <div className="fixed right-0 top-20 bottom-0">
            <ChatDock
              isCollapsed={isChatCollapsed}
              onToggleCollapse={() =>
                setIsChatCollapsed(!isChatCollapsed)
              }
              onAddFinding={handleAddFinding}
            />
          </div>
        )}

        {isChatCollapsed && (
          <ChatDock
            isCollapsed={isChatCollapsed}
            onToggleCollapse={() =>
              setIsChatCollapsed(!isChatCollapsed)
            }
            onAddFinding={handleAddFinding}
          />
        )}
      </div>
    </div>
  );
}