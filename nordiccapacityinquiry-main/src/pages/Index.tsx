import { useState, useCallback } from "react";
import { providers, distributors, countries, getProvidersByCountry } from "@/data/providers";
import InquiryForm from "@/components/InquiryForm";
import ProviderCard from "@/components/ProviderCard";
import ProviderComparison from "@/components/ProviderComparison";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Server } from "lucide-react";

const NAV_ITEMS = [
  { label: "Inquiry Form", href: "#inquiry-form" },
  ...countries.map((c) => ({ label: `${c.flag} ${c.name}`, href: `#country-${c.code}` })),
  { label: "Distributors", href: "#distributors" },
  { label: "Compare", href: "#comparison" },
];

export default function Index() {
  const [selectedForEmail, setSelectedForEmail] = useState<string[]>(
    providers.map((p) => p.id)
  );
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const toggleEmail = useCallback((id: string) => {
    setSelectedForEmail((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const toggleCompare = useCallback((id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 4) return prev;
      return [...prev, id];
    });
  }, []);

  const comparedProviders = providers.filter((p) => compareIds.includes(p.id));

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Navigation */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-6 overflow-x-auto">
          <div className="flex items-center gap-2 shrink-0">
            <Server className="h-5 w-5 text-primary" />
            <span className="font-semibold text-sm">Nordic DC Portal</span>
          </div>
          <nav className="flex gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs px-2.5 py-1.5 rounded-md hover:bg-muted transition-colors whitespace-nowrap text-muted-foreground hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {/* Hero */}
        <section className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">
            Nordic Data Center Capacity Procurement
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Initiate wholesale colocation inquiries across Sweden, Norway, Denmark, Finland
            and Iceland. Fill out the form below to email all selected providers at once, or
            browse the directory and contact them individually.
          </p>
        </section>

        {/* Inquiry Form */}
        <InquiryForm
          selectedProviderIds={selectedForEmail}
          onToggleProvider={toggleEmail}
        />

        {/* Comparison */}
        {compareIds.length > 0 && (
          <ProviderComparison
            providers={comparedProviders}
            onRemove={(id) => toggleCompare(id)}
          />
        )}

        {/* Provider Directory by Country */}
        {countries.map((country) => {
          const countryProviders = getProvidersByCountry(country.name);
          return (
            <section key={country.code} id={`country-${country.code}`} className="space-y-4">
              <h2 className="text-2xl font-semibold flex items-center gap-2">
                <span className="text-3xl">{country.flag}</span>
                {country.name}
                <Badge variant="outline" className="ml-2 text-xs">
                  {countryProviders.length} provider{countryProviders.length !== 1 && "s"}
                </Badge>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {countryProviders.map((provider) => (
                  <ProviderCard
                    key={provider.id}
                    provider={provider}
                    selected={selectedForEmail.includes(provider.id)}
                    onToggle={() => toggleEmail(provider.id)}
                    onCompareToggle={() => toggleCompare(provider.id)}
                    isComparing={compareIds.includes(provider.id)}
                  />
                ))}
              </div>
            </section>
          );
        })}

        {/* Distributors */}
        <section id="distributors" className="space-y-4">
          <h2 className="text-2xl font-semibold">
            📦 Distributors &amp; Multi-Quote Platforms
          </h2>
          <p className="text-muted-foreground text-sm">
            Submit a single RFQ and get quotes from multiple providers.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {distributors.map((d) => (
              <Card key={d.id}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{d.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{d.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {d.links.map((link) => (
                      <Button key={link.url} variant="outline" size="sm" asChild>
                        <a href={link.url} target="_blank" rel="noopener noreferrer">
                          {link.label}
                          <ExternalLink className="h-3 w-3 ml-1" />
                        </a>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t mt-12 py-6 text-center text-xs text-muted-foreground">
        Nordic Data Center Procurement Portal — Wholesale colocation capacity across the Nordics
      </footer>
    </div>
  );
}
