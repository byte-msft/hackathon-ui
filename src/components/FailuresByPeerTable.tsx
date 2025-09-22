import { Card } from "./ui/card";
import { SourceChip } from "./SourceChip";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { Info } from "lucide-react";

const failuresData = [
  { peer: "api.payment.svc.cluster.local:8080", failures: 23, percentage: "34.2%" },
  { peer: "auth.security.svc.cluster.local:8443", failures: 18, percentage: "26.8%" },
  { peer: "database.prod.svc.cluster.local:5432", failures: 12, percentage: "17.9%" },
  { peer: "redis.cache.svc.cluster.local:6379", failures: 9, percentage: "13.4%" },
  { peer: "worker.processing.svc.cluster.local:8080", failures: 5, percentage: "7.4%" },
];

interface FailuresByPeerTableProps {
  title?: string;
  source?: "MCP" | "DROP" | "CONN";
  tooltip?: string;
}

export function FailuresByPeerTable({ 
  title = "Failures by Peer", 
  source = "CONN",
  tooltip = "Connection failures grouped by remote peer endpoint"
}: FailuresByPeerTableProps) {
  return (
    <Card className="border border-[color:var(--border-color)] p-6 shadow-sm">
      <div className="mb-4 flex items-center space-x-3">
        <h3 className="text-lg font-semibold text-[color:var(--ink-900)]">{title}</h3>
        <SourceChip source={source} />
        {tooltip && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <Info className="h-4 w-4 text-[color:var(--ink-600)]" />
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-xs">{tooltip}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
      
      <div className="space-y-3">
        {failuresData.map((item, index) => (
          <div key={index} className="flex items-center justify-between py-2 border-b border-[color:var(--border-color)] last:border-b-0">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-[color:var(--ink-900)] truncate font-mono">{item.peer}</p>
            </div>
            <div className="flex items-center space-x-4 ml-4">
              <div className="flex items-center space-x-2">
                <span className="text-xs text-[color:var(--ink-600)]">Failures:</span>
                <span className="text-xs font-medium text-[color:var(--danger)]">{item.failures}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-[color:var(--ink-600)]">%:</span>
                <span className="text-xs font-medium text-[color:var(--ink-900)]">{item.percentage}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}