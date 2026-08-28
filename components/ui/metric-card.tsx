import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

type MetricCardProps = {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
};

export function MetricCard({ label, value, change, trend }: MetricCardProps) {
  const isUp = trend === "up";

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {label}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-semibold tracking-tight">{value}</div>
        <div className="mt-1 flex items-center gap-1 text-xs">
          <span
            className={
              isUp
                ? "flex items-center gap-0.5 text-success"
                : "flex items-center gap-0.5 text-destructive"
            }
          >
            {isUp ? (
              <ArrowUpRight className="h-3.5 w-3.5" />
            ) : (
              <ArrowDownRight className="h-3.5 w-3.5" />
            )}
            {change}
          </span>
          <span className="text-muted-foreground">vs last month</span>
        </div>
      </CardContent>
    </Card>
  );
}