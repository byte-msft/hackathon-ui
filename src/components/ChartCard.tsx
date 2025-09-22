import { Card } from "./ui/card";
import { ChartConfig, ChartContainer } from "./ui/chart";
import { SourceChip } from "./SourceChip";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { Info } from "lucide-react";

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  legend?: Array<{ label: string; color: string }>;
  source?: "MCP" | "DROP" | "CONN";
  tooltip?: string;
}

export function ChartCard({ title, children, legend, source, tooltip }: ChartCardProps) {
  return (
    <Card className="border border-[color:var(--border-color)] p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <h3 className="text-lg font-semibold text-[color:var(--ink-900)]">{title}</h3>
          {source && <SourceChip source={source} />}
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
        {legend && (
          <div className="flex items-center space-x-4">
            {legend.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-[color:var(--ink-600)]">{item.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="h-64">
        {children}
      </div>
    </Card>
  );
}