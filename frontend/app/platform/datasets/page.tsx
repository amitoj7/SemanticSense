import { Database, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { datasetRows } from "@/lib/mock-data";

export default function DatasetsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Dataset Registry</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 lg:grid-cols-2">
          {datasetRows.map((row) => (
            <div key={row.name} className="rounded-lg border border-slate-200 p-5">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-slate-950 text-teal-200">
                  {row.name.includes("RCV") ? <FileText className="h-5 w-5" /> : <Database className="h-5 w-5" />}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="font-semibold text-slate-950">{row.name}</h2>
                    <span className="rounded-md bg-teal-50 px-2 py-1 text-xs font-semibold text-teal-700">{row.status}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">{row.type} · {row.records} records</p>
                  <div className="mt-4">
                    <Progress value={row.coverage} />
                    <p className="mt-2 text-xs text-slate-500">{row.coverage}% indexed coverage</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

