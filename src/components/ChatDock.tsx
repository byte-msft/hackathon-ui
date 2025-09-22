import { useState } from "react";
import { Send, ChevronRight, MessageCircle, Minimize2 } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";

interface ChatMessage {
  id: string;
  content: string;
  sender: "user" | "copilot";
  timestamp: Date;
}

interface Finding {
  id: string;
  title: string;
  description: string;
  severity: "info" | "warning" | "error" | "success";
  category: "performance" | "network" | "security" | "resource" | "connection";
  source: "MCP" | "DROP" | "CONN";
  timestamp: string;
  affectedNodes?: string[];
  metrics?: {
    label: string;
    value: string;
    trend?: "up" | "down" | "stable";
  }[];
}

interface ChatDockProps {
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onAddFinding?: (finding: Finding) => void;
}

export function ChatDock({ isCollapsed, onToggleCollapse, onAddFinding }: ChatDockProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      content: "Hello! I'm your Kubernetes observability assistant. I can help you analyze network performance, troubleshoot connection issues, and explain eBPF metrics.",
      sender: "copilot",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");

  const suggestions = [
    "High packet drop rate",
    "Network latency spike",
    "Connection failures",
    "eBPF troubleshooting"
  ];

  const generateFindingFromQuery = (query: string): Finding | null => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes("packet drop") || lowerQuery.includes("drop rate")) {
      return {
        id: `finding-${Date.now()}`,
        title: "Network Packet Drop Analysis",
        description: `Analysis shows elevated packet drops affecting network performance. This could indicate buffer overflow or network congestion.`,
        severity: "warning",
        category: "network",
        source: "DROP",
        timestamp: "Just now",
        affectedNodes: ["node-03", "node-10"],
        metrics: [
          { label: "Drop Rate", value: "8.2%", trend: "up" },
          { label: "Buffer Overflows", value: "145", trend: "up" }
        ]
      };
    } else if (lowerQuery.includes("latency") || lowerQuery.includes("response time")) {
      return {
        id: `finding-${Date.now()}`,
        title: "Latency Spike Detection",
        description: `Detected increased response times in your cluster. P95 latency has increased by 40% in the last 10 minutes.`,
        severity: "warning",
        category: "performance",
        source: "CONN",
        timestamp: "Just now",
        affectedNodes: ["node-01", "node-03"],
        metrics: [
          { label: "P95 Latency", value: "45ms", trend: "up" },
          { label: "Affected Pods", value: "8", trend: "stable" }
        ]
      };
    } else if (lowerQuery.includes("connection") || lowerQuery.includes("tcp")) {
      return {
        id: `finding-${Date.now()}`,
        title: "TCP Connection Pattern Analysis",
        description: `Connection state analysis shows healthy patterns with minor optimizations possible in connection pooling.`,
        severity: "info",
        category: "connection",
        source: "CONN",
        timestamp: "Just now",
        metrics: [
          { label: "Active Connections", value: "1,892", trend: "stable" },
          { label: "Failed Handshakes", value: "12", trend: "down" }
        ]
      };
    } else if (lowerQuery.includes("memory") || lowerQuery.includes("cpu") || lowerQuery.includes("resource")) {
      return {
        id: `finding-${Date.now()}`,
        title: "Resource Utilization Insight",
        description: `Current resource utilization indicates potential scaling opportunities. Some nodes are approaching capacity limits.`,
        severity: "warning",
        category: "resource",
        source: "MCP",
        timestamp: "Just now",
        affectedNodes: ["node-10", "node-12"],
        metrics: [
          { label: "Avg CPU", value: "78%", trend: "up" },
          { label: "Avg Memory", value: "82%", trend: "up" }
        ]
      };
    }
    
    return null;
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      content: inputValue,
      sender: "user",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    const query = inputValue;
    setInputValue("");

    // Mock response with finding generation
    setTimeout(() => {
      const finding = generateFindingFromQuery(query);
      
      let responseContent = `I've analyzed your query about "${query}". Based on the current kernel events and metrics, I can provide the following insights:`;
      
      if (finding) {
        responseContent += ` I've also added a new finding to your dashboard with detailed analysis.`;
        onAddFinding?.(finding);
      } else {
        responseContent += ` While I don't have specific findings for this query, I can help you explore your cluster's MCP Kubernetes data, eBPF packet drops, and connection metrics. Try asking about packet drops, latency, or resource usage.`;
      }

      const response: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: responseContent,
        sender: "copilot",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, response]);
    }, 1500);
  };

  if (isCollapsed) {
    return (
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50">
        <Button
          variant="default"
          size="sm"
          onClick={onToggleCollapse}
          className="h-12 w-12 rounded-full bg-[color:var(--brand)] hover:bg-[color:var(--brand-600)] shadow-lg"
        >
          <MessageCircle className="h-5 w-5" />
        </Button>
      </div>
    );
  }

  return (
    <div className="w-80 border-l bg-surface flex flex-col h-full">
      <div className="border-b p-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <MessageCircle className="h-5 w-5 text-[color:var(--brand)]" />
          <h2 className="font-semibold text-[color:var(--ink-900)]">Copilot</h2>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleCollapse}
        >
          <Minimize2 className="h-4 w-4" />
        </Button>
      </div>

      <div className="p-4 border-b">
        <div className="mb-3 p-2 bg-[color:var(--muted-bg)] rounded-lg">
          <p className="text-xs text-[color:var(--ink-600)]">
            <strong>Scope:</strong> Only MCP Kubernetes, drop eBPF, and connection-summary eBPF metrics/events are supported in this prototype.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="cursor-pointer hover:bg-[color:var(--brand)] hover:text-white transition-colors text-xs"
              onClick={() => setInputValue(suggestion)}
            >
              {suggestion}
            </Badge>
          ))}
        </div>
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-3 text-sm ${
                  message.sender === "user"
                    ? "bg-[color:var(--brand)] text-white"
                    : "bg-[color:var(--muted-bg)] text-[color:var(--ink-900)]"
                }`}
              >
                {message.content}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="border-t p-4">
        <div className="flex space-x-2">
          <Input
            placeholder="Ask about your cluster..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            className="flex-1"
          />
          <Button
            size="sm"
            onClick={handleSendMessage}
            disabled={!inputValue.trim()}
            className="bg-[color:var(--brand)] hover:bg-[color:var(--brand-600)]"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}