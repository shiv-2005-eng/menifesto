import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, FileText } from "lucide-react";

interface PromiseCardProps {
  title: string;
  category: string;
  status: "fulfilled" | "partial" | "unfulfilled" | "progress";
  description: string;
  party: string;
  year: number;
  evidence?: string;
}

const PromiseCard = ({
  title,
  category,
  status,
  description,
  party,
  year,
  evidence,
}: PromiseCardProps) => {
  const getStatusColor = () => {
    switch (status) {
      case "fulfilled":
        return "bg-success text-white";
      case "partial":
        return "bg-warning text-white";
      case "unfulfilled":
        return "bg-destructive text-white";
      case "progress":
        return "bg-info text-white";
      default:
        return "bg-muted";
    }
  };

  const getStatusText = () => {
    switch (status) {
      case "fulfilled":
        return "Fulfilled";
      case "partial":
        return "Partially Fulfilled";
      case "unfulfilled":
        return "Not Fulfilled";
      case "progress":
        return "In Progress";
      default:
        return "Unknown";
    }
  };

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <CardHeader className="border-b bg-muted/30 pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <Badge variant="outline" className="mb-2">
              {category}
            </Badge>
            <h3 className="font-semibold leading-tight">{title}</h3>
          </div>
          <Badge className={getStatusColor()}>{getStatusText()}</Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <p className="mb-4 text-sm text-muted-foreground">{description}</p>
        
        <div className="mb-4 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{party}</span>
          <span>•</span>
          <span>{year}</span>
        </div>

        {evidence && (
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="gap-2 h-8 text-xs">
              <FileText className="h-3 w-3" />
              View Evidence
            </Button>
            <Button variant="ghost" size="sm" className="gap-2 h-8 text-xs">
              <ExternalLink className="h-3 w-3" />
              Sources
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PromiseCard;
