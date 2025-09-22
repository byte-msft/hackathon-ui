import { Info, TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "./ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

interface KpiTileProps {
  title: string;
  value: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  tooltip?: string;
  status?: "normal" | "warning" | "danger";
}

export function KpiTile({ title, value, trend, trendValue, tooltip, status = "normal" }: KpiTileProps) {
  const getStatusColor = () => {
    switch (status) {
      case "warning": return "text-[color:var(--warning)]";
      case "danger": return "text-[color:var(--danger)]";
      default: return "text-[color:var(--ink-900)]";
    }
  };

  const getTrendIcon = () => {
    if (trend === "up") return <TrendingUp className="h-4 w-4 text-[color:var(--success)]" />;
    if (trend === "down") return <TrendingDown className="h-4 w-4 text-[color:var(--danger)]" />;
    return null;
  };

  return (
    <Card className="border border-[color:var(--border-color)] p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <p className="font-medium text-[color:var(--ink-600)]" style={{ fontSize: '12px' }}>{title}</p>
            {tooltip && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="h-3 w-3 text-[color:var(--ink-600)]" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-xs">{tooltip}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
          <p className={`text-xl font-semibold ${getStatusColor()} mt-1`} style={{ fontSize: '20px' }}>{value}</p>
          {trend && trendValue && (
            <div className="flex items-center space-x-1 mt-2">
              {getTrendIcon()}
              <span className="text-[color:var(--ink-600)]" style={{ fontSize: '12px' }}>{trendValue}</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}