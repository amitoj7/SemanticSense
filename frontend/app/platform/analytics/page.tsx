import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfidenceChart, DistributionChart, MonitoringChart, TrendChart } from "@/components/platform/charts";
import { KpiCard } from "@/components/platform/kpi-card";

const cards = [
  { label: "Query Volume", value: "15.1K", change: "+19.2%" },
  { label: "Retrieval Accuracy", value: "92%", change: "+5.6%" },
  { label: "User Activity", value: "4.8K", change: "+12.0%" },
  { label: "Search Performance", value: "128ms", change: "-22ms" }
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((item, index) => (
          <KpiCard key={item.label} {...item} index={index} />
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Category Trends</CardTitle></CardHeader>
          <CardContent><TrendChart /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Retrieval Accuracy and Throughput</CardTitle></CardHeader>
          <CardContent><MonitoringChart /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Classification Distribution</CardTitle></CardHeader>
          <CardContent><DistributionChart /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Confidence Distribution</CardTitle></CardHeader>
          <CardContent><ConfidenceChart /></CardContent>
        </Card>
      </div>
    </div>
  );
}

