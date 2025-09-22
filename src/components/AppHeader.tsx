import { Home, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Switch } from "./ui/switch";
import { ThemeToggle } from "./ThemeToggle";

interface AppHeaderProps {
  onNavigateHome?: () => void;
  currentScreen?: string;
}

export function AppHeader({ onNavigateHome, currentScreen }: AppHeaderProps) {
  return (
    <header className="border-b bg-surface px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <button
              onClick={onNavigateHome}
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
            >
              <Home className="h-5 w-5 text-[color:var(--brand)]" />
              <h1 className="font-semibold text-[color:var(--ink-900)]" style={{ fontSize: '28px' }}>KernelSight AI</h1>
            </button>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="font-medium text-[color:var(--ink-600)]" style={{ fontSize: '12px' }}>Cluster:</span>
              <Select defaultValue="mcp-k8s-prod">
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mcp-k8s-prod">mcp-k8s-prod</SelectItem>
                  <SelectItem value="mcp-k8s-staging">mcp-k8s-staging</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="font-medium text-[color:var(--ink-600)]" style={{ fontSize: '12px' }}>Namespace:</span>
              <Select defaultValue={currentScreen === "pod-detail" ? "payment" : "all"}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="default">default</SelectItem>
                  <SelectItem value="payment">payment</SelectItem>
                  <SelectItem value="kube-system">kube-system</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="font-medium text-[color:var(--ink-600)]" style={{ fontSize: '12px' }}>Time:</span>
              <Select defaultValue="5m">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5m">Last 5 min</SelectItem>
                  <SelectItem value="15m">Last 15 min</SelectItem>
                  <SelectItem value="1h">Last 1 hour</SelectItem>
                  <SelectItem value="6h">Last 6 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-[color:var(--ink-600)]">Capture:</span>
            <Switch defaultChecked={currentScreen === "pod-detail"} />
            <span className="text-sm font-medium text-[color:var(--ink-600)]">
              {currentScreen === "pod-detail" ? "ON" : "OFF"}
            </span>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}