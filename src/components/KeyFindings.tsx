import { AlertTriangle, CheckCircle, XCircle, Clock, TrendingUp, Network, Cpu, MemoryStick } from "lucide-react";
import { Card } from "./ui/card";
import { SourceChip } from "./SourceChip";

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

interface KeyFindingsProps {
  findings: Finding[];
  className?: string;
}

const getSeverityIcon = (severity: FindingSeverity) => {
  switch (severity) {
    case "error":
      return <XCircle className="w-4 h-4 text-[color:var(--danger)]" />;
    case "warning":
      return <AlertTriangle className="w-4 h-4 text-[color:var(--warning)]" />;
    case "success":
      return <CheckCircle className="w-4 h-4 text-[color:var(--success)]" />;
    default:
      return <Clock className="w-4 h-4 text-[color:var(--ink-600)]" />;
  }
};

const getCategoryIcon = (category: FindingCategory) => {
  switch (category) {
    case "performance":
      return <TrendingUp className="w-4 h-4" />;
    case "network":
      return <Network className="w-4 h-4" />;
    case "resource":
      return <Cpu className="w-4 h-4" />;
    case "connection":
      return <MemoryStick className="w-4 h-4" />;
    default:
      return <AlertTriangle className="w-4 h-4" />;
  }
};

const getSeverityBorderColor = (severity: FindingSeverity): string => {
  switch (severity) {
    case "error":
      return "border-l-[color:var(--danger)]";
    case "warning":
      return "border-l-[color:var(--warning)]";
    case "success":
      return "border-l-[color:var(--success)]";
    default:
      return "border-l-[color:var(--brand)]";
  }
};

const getTrendIcon = (trend?: "up" | "down" | "stable") => {
  if (!trend) return null;
  
  switch (trend) {
    case "up":
      return <span className="text-[color:var(--danger)] text-xs">↗</span>;
    case "down":
      return <span className="text-[color:var(--success)] text-xs">↘</span>;
    case "stable":
      return <span className="text-[color:var(--ink-600)] text-xs">→</span>;
  }
};

export function KeyFindings({ findings, className = "" }: KeyFindingsProps) {
  if (findings.length === 0) {
    return (
      <div className={`space-y-3 ${className}`}>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[color:var(--ink-900)]">
            Key Findings
          </h2>
          <span className="text-xs text-[color:var(--ink-600)]">
            AI-powered insights from kernel events
          </span>
        </div>
        
        <Card className="border border-[color:var(--border-color)] p-4 text-center">
          <div className="space-y-2">
            <div className="w-8 h-8 mx-auto rounded-full bg-[color:var(--muted-bg)] flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-[color:var(--ink-600)]" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-[color:var(--ink-900)] mb-1">
                No findings yet
              </h3>
              <p className="text-xs text-[color:var(--ink-600)]">
                Start a conversation in the chat to get AI-powered insights.
              </p>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-[color:var(--ink-900)]">
          Key Findings
        </h2>
        <div className="flex items-center space-x-3 text-xs text-[color:var(--ink-600)]">
          <span>AI-powered insights</span>
          <span>•</span>
          <span>{findings.length}/5 finding{findings.length !== 1 ? 's' : ''}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
        {findings.map((finding) => (
          <Card 
            key={finding.id} 
            className={`border border-[color:var(--border-color)] border-l-4 ${getSeverityBorderColor(finding.severity)} p-3 shadow-sm hover:shadow-md transition-shadow`}
          >
            <div className="space-y-2">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1.5">
                  {getSeverityIcon(finding.severity)}
                  <div className="flex items-center text-[color:var(--ink-600)]">
                    {getCategoryIcon(finding.category)}
                  </div>
                </div>
                
                <div className="flex items-center space-x-1.5">
                  <SourceChip source={finding.source} />
                  <span className="text-xs text-[color:var(--ink-600)]">
                    {finding.timestamp}
                  </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="space-y-1">
                <h3 className="text-sm font-medium text-[color:var(--ink-900)] leading-snug">
                  {finding.title}
                </h3>
                <p className="text-xs text-[color:var(--ink-600)] leading-relaxed line-clamp-2">
                  {finding.description}
                </p>
              </div>
              
              {/* Metrics and Affected Nodes on same row */}
              <div className="flex items-center justify-between pt-1.5 border-t border-[color:var(--border-color)]">
                {/* Metrics */}
                {finding.metrics && finding.metrics.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {finding.metrics.slice(0, 2).map((metric, index) => (
                      <div key={index} className="flex items-center space-x-1">
                        <span className="text-xs text-[color:var(--ink-600)]">
                          {metric.label}:
                        </span>
                        <span className="text-xs font-medium text-[color:var(--ink-900)]">
                          {metric.value}
                        </span>
                        {getTrendIcon(metric.trend)}
                      </div>
                    ))}
                  </div>
                )}
                
                {/* Affected Nodes */}
                {finding.affectedNodes && finding.affectedNodes.length > 0 && (
                  <div className="flex items-center space-x-1">
                    <span className="text-xs text-[color:var(--ink-600)]">
                      Nodes:
                    </span>
                    <div className="flex gap-1">
                      {finding.affectedNodes.slice(0, 2).map((node) => (
                        <span 
                          key={node}
                          className="px-1.5 py-0.5 text-xs bg-[color:var(--muted-bg)] text-[color:var(--ink-900)] rounded text-xs"
                        >
                          {node}
                        </span>
                      ))}
                      {finding.affectedNodes.length > 2 && (
                        <span className="text-xs text-[color:var(--ink-600)]">
                          +{finding.affectedNodes.length - 2}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}