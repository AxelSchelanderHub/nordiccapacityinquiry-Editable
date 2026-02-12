import { Provider } from "@/data/providers";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  providers: Provider[];
  onRemove: (id: string) => void;
}

const dimensions: { label: string; key: keyof Provider }[] = [
  { label: "Country", key: "country" },
  { label: "Topology Options", key: "topologyOptions" },
  { label: "Compliance", key: "complianceCerts" },
  { label: "Cooling Types", key: "coolingTypes" },
  { label: "Connectivity", key: "connectivityOptions" },
];

export default function ProviderComparison({ providers: compared, onRemove }: Props) {
  if (compared.length === 0) return null;

  return (
    <Card id="comparison" className="border-2 border-primary/20">
      <CardHeader>
        <CardTitle className="text-xl">Provider Comparison</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[160px]">Dimension</TableHead>
              {compared.map((p) => (
                <TableHead key={p.id}>
                  <div className="flex items-center gap-1">
                    {p.name}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-5 w-5"
                      onClick={() => onRemove(p.id)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {dimensions.map((dim) => (
              <TableRow key={dim.key}>
                <TableCell className="font-medium">{dim.label}</TableCell>
                {compared.map((p) => {
                  const val = p[dim.key];
                  return (
                    <TableCell key={p.id}>
                      {Array.isArray(val) ? (
                        <div className="flex flex-wrap gap-1">
                          {val.map((v) => (
                            <Badge key={v} variant="outline" className="text-xs">
                              {v}
                            </Badge>
                          ))}
                        </div>
                      ) : (
                        <span>{String(val)}</span>
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
