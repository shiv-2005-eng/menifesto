import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface PartyCardProps {
  name: string;
  year: number;
  totalPromises: number;
  fulfilled: number;
  partial: number;
  unfulfilled: number;
  inProgress: number;
  trend?: "up" | "down" | "stable";
}

const PartyCard = ({
  name,
  year,
  totalPromises,
  fulfilled,
  partial,
  unfulfilled,
  inProgress,
  trend = "stable",
}: PartyCardProps) => {
  const fulfillmentRate = Math.round((fulfilled / totalPromises) * 100);

  const getTrendIcon = () => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-success" />;
      case "down":
        return <TrendingDown className="h-4 w-4 text-destructive" />;
      default:
        return <Minus className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="border-b bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl">{name}</CardTitle>
            <p className="text-sm text-muted-foreground">Election {year}</p>
          </div>
          <div className="flex items-center gap-2">
            {getTrendIcon()}
            <Badge variant="secondary">{fulfillmentRate}%</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Overall Fulfillment</span>
            <span className="font-semibold">{fulfillmentRate}%</span>
          </div>
          <Progress value={fulfillmentRate} className="h-3" />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-chart-fulfilled" />
              <span className="text-sm">Fulfilled</span>
            </div>
            <span className="font-medium">{fulfilled}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-chart-progress" />
              <span className="text-sm">In Progress</span>
            </div>
            <span className="font-medium">{inProgress}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-chart-partial" />
              <span className="text-sm">Partial</span>
            </div>
            <span className="font-medium">{partial}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-chart-unfulfilled" />
              <span className="text-sm">Not Fulfilled</span>
            </div>
            <span className="font-medium">{unfulfilled}</span>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t">
          <div className="text-sm text-muted-foreground">
            Total Promises: <span className="font-semibold text-foreground">{totalPromises}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PartyCard;
