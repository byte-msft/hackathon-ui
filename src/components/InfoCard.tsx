import { Card } from "./ui/card";
import { ReactNode } from "react";

interface InfoCardProps {
  title: string;
  status?: "healthy" | "warning" | "error";
  children?: ReactNode;
  // Legacy props for backwards compatibility
  label?: string;
  value?: string;
}

export function InfoCard({ title, status = "healthy", children, label, value }: InfoCardProps) {
  const getStatusColor = () => {
    switch (status) {
      case "warning": return "var(--warning)";
      case "error": return "var(--danger)";
      default: return "var(--success)";
    }
  };

  const getValueColor = () => {
    switch (status) {
      case "warning": return "text-[color:var(--warning)]";
      case "error": return "text-[color:var(--danger)]";
      default: return "text-[color:var(--ink-900)]";
    }
  };

  // Legacy support
  if (label && value) {
    return (
      <Card className="border border-[color:var(--border-color)] p-4 shadow-sm">
        <div className="space-y-1">
          <p className="text-sm font-medium text-[color:var(--ink-600)]">{label}</p>
          <p className={`text-lg font-semibold ${getValueColor()}`}>{value}</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="border border-[color:var(--border-color)] p-4 shadow-sm">
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <div 
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: getStatusColor() }}
          />
          <h3 className="font-semibold text-[color:var(--ink-900)]">{title}</h3>
        </div>
        {children}
      </div>
    </Card>
  );
}