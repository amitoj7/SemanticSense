import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const keywords = [
  ["supplier concentration", 94],
  ["workload identity", 89],
  ["regulatory readiness", 84],
  ["deferred revenue", 78],
  ["operational exposure", 73]
];

const heatmap = Array.from({ length: 48 }, (_, index) => 35 + ((index * 17) % 60));

export default function XaiPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <Card>
        <CardHeader>
          <CardTitle>Important Keywords</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {keywords.map(([word, value]) => (
            <div key={word} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-semibold text-slate-900">{word}</span>
                <span className="text-teal-600">{value}%</span>
              </div>
              <Progress value={Number(value)} />
            </div>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Attention Heatmap and Category Reasoning</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-8 gap-2">
            {heatmap.map((value, index) => (
              <div
                key={index}
                className="h-12 rounded-md border border-white"
                style={{ backgroundColor: `rgba(20, 184, 166, ${value / 100})` }}
                title={`Attention ${value}%`}
              />
            ))}
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {["Regulatory Risk", "Supply Chain", "Cybersecurity"].map((item) => (
              <div key={item} className="rounded-md border border-slate-200 p-4">
                <p className="font-semibold text-slate-950">{item}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">Category probability increased because the text contains high-weight operational controls, governance terms, and dependency signals.</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

