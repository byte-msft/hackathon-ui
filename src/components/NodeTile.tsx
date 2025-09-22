import { Card } from "./ui/card";

interface NodeTileProps {
  name: string;
  status: "healthy" | "warning" | "error" | "sustained";
  cpuUsage: string;
  memoryUsage: string;
  onClick?: () => void;
}

export function NodeTile({ name, status, cpuUsage, memoryUsage, onClick }: NodeTileProps) {
  const getStatusColor = () => {
    switch (status) {
      case "healthy": return "bg-[color:var(--success)]"; // Green
      case "warning": return "bg-[color:var(--warning)]"; // Orange  
      case "error": return "bg-[color:var(--danger)]"; // Red
      case "sustained": return "bg-amber-700"; // Brown for sustained high usage
      default: return "bg-[color:var(--ink-600)]";
    }
  };

  return (
    <Card 
      className="border border-[color:var(--border-color)] p-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow focus:outline-none focus:ring-2 focus:ring-[color:var(--brand)] focus:ring-offset-2"
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${name} - CPU: ${cpuUsage}, Memory: ${memoryUsage}, Status: ${status}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`h-3 w-3 rounded-full ${getStatusColor()}`} />
          <div>
            <p className="font-semibold text-[color:var(--ink-900)]">{name}</p>
            <div className="flex space-x-4 mt-1">
              <span className="text-xs text-[color:var(--ink-600)]">CPU: {cpuUsage}</span>
              <span className="text-xs text-[color:var(--ink-600)]">MEM: {memoryUsage}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}