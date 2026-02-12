import { Provider } from "@/data/providers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ExternalLink } from "lucide-react";

interface ProviderCardProps {
  provider: Provider;
  selected: boolean;
  onToggle: () => void;
  onCompareToggle?: () => void;
  isComparing?: boolean;
}

export default function ProviderCard({
  provider,
  selected,
  onToggle,
  onCompareToggle,
  isComparing,
}: ProviderCardProps) {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg leading-tight">{provider.name}</CardTitle>
          <label className="flex items-center gap-1.5 cursor-pointer shrink-0 text-sm text-muted-foreground">
            <Checkbox checked={selected} onCheckedChange={onToggle} />
            Email
          </label>
        </div>
        <p className="text-sm text-muted-foreground">{provider.description}</p>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 flex-1">
        <div className="flex flex-wrap gap-1">
          {provider.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mt-auto pt-2">
          {provider.links.map((link) => (
            <Button key={link.url} variant="outline" size="sm" asChild>
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.label}
                <ExternalLink className="h-3 w-3 ml-1" />
              </a>
            </Button>
          ))}
        </div>
        {onCompareToggle && (
          <Button
            variant={isComparing ? "default" : "ghost"}
            size="sm"
            onClick={onCompareToggle}
            className="w-full mt-1"
          >
            {isComparing ? "Remove from comparison" : "Add to compare"}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
