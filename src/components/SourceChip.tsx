import { Badge } from "./ui/badge";

interface SourceChipProps {
  source: "MCP" | "DROP" | "CONN";
}

export function SourceChip({ source }: SourceChipProps) {
  const getSourceColor = (src: string) => {
    switch (src) {
      case "MCP":
        return "bg-[color:var(--brand)]/10 text-[color:var(--brand)] border-[color:var(--brand)]/20";
      case "DROP":
        return "bg-[color:var(--danger)]/10 text-[color:var(--danger)] border-[color:var(--danger)]/20";
      case "CONN":
        return "bg-[color:var(--success)]/10 text-[color:var(--success)] border-[color:var(--success)]/20";
      default:
        return "bg-[color:var(--ink-600)]/10 text-[color:var(--ink-600)] border-[color:var(--ink-600)]/20";
    }
  };

  return (
    <Badge 
      variant="outline" 
      className={`text-xs px-1 py-0 h-4 ${getSourceColor(source)}`}
    >
      {source}
    </Badge>
  );
}