import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Model Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">Classifier</label>
          <Input defaultValue="distilbert-base-uncased-rcv1-v2" />
          <label className="block text-sm font-medium text-slate-700">Embedding Model</label>
          <Input defaultValue="BAAI/bge-m3" />
          <label className="block text-sm font-medium text-slate-700">Vector Index</label>
          <Input defaultValue="faiss-enterprise-knowledge-prod" />
          <Button>Save Configuration</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Enterprise Controls</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {["Ground every answer in retrieved sources", "Enable source-level access control", "Log explainability traces", "Require confidence threshold above 0.80"].map((item) => (
            <label key={item} className="flex items-center gap-3 rounded-md border border-slate-200 p-3 text-sm">
              <input type="checkbox" className="h-4 w-4 accent-teal-500" defaultChecked />
              {item}
            </label>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

