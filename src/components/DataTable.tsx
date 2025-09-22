import { ArrowUpDown } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

interface Column {
  key: string;
  label: string;
  sortable?: boolean;
}

interface DataTableProps {
  title: string;
  columns: Column[];
  data: Record<string, any>[];
  onRowClick?: (row: Record<string, any>) => void;
}

export function DataTable({ title, columns, data, onRowClick }: DataTableProps) {
  return (
    <Card className="border border-[color:var(--border-color)] p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-[color:var(--ink-900)] mb-4">{title}</h3>
      
      <div className="overflow-hidden rounded-lg border border-[color:var(--border-color)]">
        <table className="w-full">
          <thead className="bg-[color:var(--muted-bg)]">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="px-4 py-3 text-left">
                  <div className="flex items-center space-x-1">
                    <span className="text-sm font-medium text-[color:var(--ink-600)]">
                      {column.label}
                    </span>
                    {column.sortable && (
                      <Button variant="ghost" size="sm" className="h-4 w-4 p-0">
                        <ArrowUpDown className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr
                key={index}
                className={`border-t border-[color:var(--border-color)] ${
                  onRowClick ? "cursor-pointer hover:bg-[color:var(--muted-bg)]" : ""
                }`}
                onClick={() => onRowClick?.(row)}
              >
                {columns.map((column) => (
                  <td key={column.key} className="px-4 py-3">
                    <span className="text-sm text-[color:var(--ink-900)]">
                      {row[column.key]}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}