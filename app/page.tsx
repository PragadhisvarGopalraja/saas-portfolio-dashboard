import { MetricCard } from "@/components/ui/metric-card";
import { RevenueChart } from "@/components/ui/revenue-chart";
import { TransactionsTable } from "@/components/ui/transactions-table";
import { metrics } from "@/lib/data";

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
        <p className="text-sm text-muted-foreground">
          Welcome back — here&apos;s what&apos;s happening with your business today.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>

      <RevenueChart />

      <TransactionsTable />
    </div>
  );
}