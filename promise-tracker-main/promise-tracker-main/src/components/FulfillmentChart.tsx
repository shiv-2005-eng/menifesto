import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
  {
    category: "Economy",
    fulfilled: 45,
    partial: 28,
    unfulfilled: 15,
    progress: 12,
  },
  {
    category: "Healthcare",
    fulfilled: 38,
    partial: 22,
    unfulfilled: 25,
    progress: 15,
  },
  {
    category: "Education",
    fulfilled: 52,
    partial: 18,
    unfulfilled: 20,
    progress: 10,
  },
  {
    category: "Environment",
    fulfilled: 30,
    partial: 35,
    unfulfilled: 20,
    progress: 15,
  },
  {
    category: "Infrastructure",
    fulfilled: 42,
    partial: 25,
    unfulfilled: 18,
    progress: 15,
  },
];

const FulfillmentChart = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Promise Fulfillment by Category</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="category" 
              tick={{ fill: "hsl(var(--muted-foreground))" }}
              stroke="hsl(var(--border))"
            />
            <YAxis 
              tick={{ fill: "hsl(var(--muted-foreground))" }}
              stroke="hsl(var(--border))"
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "var(--radius)",
              }}
            />
            <Legend />
            <Bar dataKey="fulfilled" fill="hsl(var(--chart-fulfilled))" name="Fulfilled" />
            <Bar dataKey="progress" fill="hsl(var(--chart-progress))" name="In Progress" />
            <Bar dataKey="partial" fill="hsl(var(--chart-partial))" name="Partial" />
            <Bar dataKey="unfulfilled" fill="hsl(var(--chart-unfulfilled))" name="Not Fulfilled" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default FulfillmentChart;
