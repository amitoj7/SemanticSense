import { Cpu, Gauge, HardDrive, Server, ShieldAlert, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MonitoringChart } from "@/components/platform/charts";

const ops = [
  ["API Latency", "128ms", Gauge],
  ["Requests Per Minute", "1,680", Zap],
  ["Memory Usage", "61%", HardDrive],
  ["GPU Usage", "48%", Cpu],
  ["Search Throughput", "8.4k/min", Server],
  ["Error Rate", "0.3%", ShieldAlert]
];

export default function MonitoringPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {ops.map(([label, value, Icon]) => (
          <Card key={label as string} className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{label as string}</p>
                <p className="mt-2 text-3xl font-semibold tracking-normal text-slate-950">{value as string}</p>
              </div>
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-slate-950 text-teal-200">
                <Icon className="h-5 w-5" />
              </span>
            </div>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Operations Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <MonitoringChart />
        </CardContent>
      </Card>
    </div>
  );
}

