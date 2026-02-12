import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { providers } from "@/data/providers";
import { Mail, Send } from "lucide-react";

const LOCATIONS = ["Stockholm", "Helsinki", "Oslo", "Copenhagen", "Iceland"];
const TOPOLOGIES = ["Private suite", "Dedicated hall", "Powered shell", "Build-to-suit"];
const REDUNDANCIES = ["N+1 power", "2N power"];
const COOLING_OPTIONS = ["Air", "Liquid-ready", "Rear-door HX", "Other"];
const COMPLIANCE_OPTIONS = ["ISO 27001", "SOC 2", "PCI DSS"];

interface InquiryFormProps {
  selectedProviderIds: string[];
  onToggleProvider: (id: string) => void;
}

export default function InquiryForm({ selectedProviderIds, onToggleProvider }: InquiryFormProps) {
  const [email, setEmail] = useState("");
  const [locations, setLocations] = useState<string[]>([]);
  const [capacity, setCapacity] = useState("");
  const [density, setDensity] = useState([30]);
  const [topology, setTopology] = useState("");
  const [redundancy, setRedundancy] = useState<string[]>([]);
  const [sla, setSla] = useState("");
  const [cooling, setCooling] = useState<string[]>([]);
  const [compliance, setCompliance] = useState<string[]>([]);
  const [connectivity, setConnectivity] = useState("");
  const [timeline, setTimeline] = useState("");
  const [security, setSecurity] = useState("");

  const toggleItem = (arr: string[], item: string, setter: (v: string[]) => void) => {
    setter(arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item]);
  };

  const selectedProviders = providers.filter((p) => selectedProviderIds.includes(p.id));

  const buildMailto = () => {
    const bccEmails = selectedProviders
      .map((p) => p.salesEmail)
      .filter(Boolean)
      .join(",");

    const subject = encodeURIComponent(
      `Wholesale Colocation Capacity Inquiry — ${locations.join(", ") || "Nordics"}`
    );

    const body = encodeURIComponent(
      `IMPORTANT: Please reply to the sender's email address (${email}) shown in CC, not to this no-reply address.

---

Nordic Data Center Capacity — Initial Inquiry

Contact email: ${email}

Location(s): ${locations.join(", ") || "Not specified"}
Capacity: ${capacity || "Not specified"}
Density target: ${density[0]} kW/rack
Topology: ${topology || "Not specified"}
Redundancy: ${redundancy.join(", ") || "Not specified"}
SLA requirement: ${sla || "Not specified"}
Cooling: ${cooling.join(", ") || "Not specified"}
Compliance: ${compliance.join(", ") || "Not specified"}
Connectivity: ${connectivity || "Not specified"}
Timeline: ${timeline || "Not specified"}
Security requirements: ${security || "Not specified"}

---
This inquiry was sent to ${selectedProviders.length} provider(s) via the Nordic Data Center Procurement Portal.
Please reply directly to: ${email}
`
    );

    return `mailto:?cc=${encodeURIComponent(email)}&bcc=${encodeURIComponent(bccEmails)}&subject=${subject}&body=${body}`;
  };

  const handleSubmit = () => {
    if (!email) return;
    window.location.href = buildMailto();
  };

  return (
    <Card className="border-2" id="inquiry-form">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Mail className="h-6 w-6 text-primary" />
          <CardTitle className="text-xl">Bulk Capacity Inquiry</CardTitle>
        </div>
        <CardDescription>
          Fill in your requirements below. Submitting opens your email client with all selected
          providers in BCC and your email in CC, so they reply directly to you.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email">Your Email Address *</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            Providers will be instructed to reply to this address.
          </p>
        </div>

        {/* Locations */}
        <div className="space-y-2">
          <Label>Location(s)</Label>
          <div className="flex flex-wrap gap-2">
            {LOCATIONS.map((loc) => (
              <label key={loc} className="flex items-center gap-1.5 cursor-pointer">
                <Checkbox
                  checked={locations.includes(loc)}
                  onCheckedChange={() => toggleItem(locations, loc, setLocations)}
                />
                <span className="text-sm">{loc}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Capacity + Density */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="capacity">Capacity (MW or racks × kW/rack)</Label>
            <Input
              id="capacity"
              placeholder="e.g. 2 MW or 50 racks @ 30 kW/rack"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Density Target: {density[0]} kW/rack</Label>
            <Slider
              min={5}
              max={100}
              step={1}
              value={density}
              onValueChange={setDensity}
              className="mt-3"
            />
            <p className="text-xs text-muted-foreground">AI workloads typically 20–60 kW+</p>
          </div>
        </div>

        {/* Topology + Redundancy */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Topology</Label>
            <div className="flex flex-wrap gap-2">
              {TOPOLOGIES.map((t) => (
                <Badge
                  key={t}
                  variant={topology === t ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => setTopology(topology === t ? "" : t)}
                >
                  {t}
                </Badge>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label>Redundancy</Label>
            <div className="flex flex-wrap gap-2">
              {REDUNDANCIES.map((r) => (
                <label key={r} className="flex items-center gap-1.5 cursor-pointer">
                  <Checkbox
                    checked={redundancy.includes(r)}
                    onCheckedChange={() => toggleItem(redundancy, r, setRedundancy)}
                  />
                  <span className="text-sm">{r}</span>
                </label>
              ))}
            </div>
            <div className="space-y-1 mt-2">
              <Label htmlFor="sla">Desired SLA</Label>
              <Input
                id="sla"
                placeholder="e.g. 99.999% uptime"
                value={sla}
                onChange={(e) => setSla(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Cooling + Compliance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Cooling</Label>
            <div className="flex flex-wrap gap-2">
              {COOLING_OPTIONS.map((c) => (
                <label key={c} className="flex items-center gap-1.5 cursor-pointer">
                  <Checkbox
                    checked={cooling.includes(c)}
                    onCheckedChange={() => toggleItem(cooling, c, setCooling)}
                  />
                  <span className="text-sm">{c}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label>Compliance</Label>
            <div className="flex flex-wrap gap-2">
              {COMPLIANCE_OPTIONS.map((c) => (
                <label key={c} className="flex items-center gap-1.5 cursor-pointer">
                  <Checkbox
                    checked={compliance.includes(c)}
                    onCheckedChange={() => toggleItem(compliance, c, setCompliance)}
                  />
                  <span className="text-sm">{c}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Connectivity */}
        <div className="space-y-2">
          <Label htmlFor="connectivity">Connectivity</Label>
          <Textarea
            id="connectivity"
            placeholder="Carriers, IX needs, dark fiber, cross-connects…"
            value={connectivity}
            onChange={(e) => setConnectivity(e.target.value)}
          />
        </div>

        {/* Timeline + Security */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="timeline">Timeline</Label>
            <Input
              id="timeline"
              placeholder="Target date for first power and full ramp"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="security">Security Requirements</Label>
            <Input
              id="security"
              placeholder="Access model, CCTV retention, visitor policy…"
              value={security}
              onChange={(e) => setSecurity(e.target.value)}
            />
          </div>
        </div>

        {/* Selected providers summary */}
        <div className="rounded-md border p-4 bg-muted/30">
          <p className="text-sm font-medium mb-2">
            Selected providers ({selectedProviderIds.length}):
          </p>
          {selectedProviderIds.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Scroll down and check providers to include in your email blast.
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {selectedProviders.map((p) => (
                <Badge
                  key={p.id}
                  variant="secondary"
                  className="cursor-pointer"
                  onClick={() => onToggleProvider(p.id)}
                >
                  {p.name} ✕
                </Badge>
              ))}
            </div>
          )}
        </div>

        <Button
          size="lg"
          className="w-full"
          onClick={handleSubmit}
          disabled={!email || selectedProviderIds.length === 0}
        >
          <Send className="h-4 w-4 mr-2" />
          Open Email Client with {selectedProviderIds.length} Provider(s) in BCC
        </Button>
      </CardContent>
    </Card>
  );
}
