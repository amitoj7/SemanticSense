import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfidenceChart, DistributionChart, TrendChart } from "@/components/platform/charts";
import { KpiCard } from "@/components/platform/kpi-card";
import { kpis, searchResults } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg bg-aurora-radial p-6 text-white shadow-panel">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-200">SemanticSense Dashboard</p>
        <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-normal">Monitor classification, retrieval, RAG quality, and enterprise knowledge coverage in one command center.</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((item, index) => (
          <KpiCard key={item.label} {...item} index={index} />
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
        <Card>
          <CardHeader>
            <CardTitle>Query Volume and RAG Adoption</CardTitle>
          </CardHeader>
          <CardContent>
            <TrendChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Classification Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <DistributionChart />
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <CardHeader>
            <CardTitle>Confidence Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ConfidenceChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>High Signal Retrieved Knowledge</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {searchResults.map((item) => (
              <div key={item.title} className="rounded-md border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-semibold text-slate-950">{item.title}</p>
                  <span className="rounded-md bg-teal-50 px-2 py-1 text-xs font-semibold text-teal-700">{Math.round(item.score * 100)}%</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.preview}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

