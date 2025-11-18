import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SearchFilters from "@/components/SearchFilters";
import PartyCard from "@/components/PartyCard";
import PromiseCard from "@/components/PromiseCard";
import FulfillmentChart from "@/components/FulfillmentChart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
  const mockParties = [
    {
      name: "Progressive Alliance",
      year: 2024,
      totalPromises: 87,
      fulfilled: 45,
      partial: 22,
      unfulfilled: 12,
      inProgress: 8,
      trend: "up" as const,
    },
    {
      name: "National Reform Party",
      year: 2024,
      totalPromises: 92,
      fulfilled: 38,
      partial: 28,
      unfulfilled: 18,
      inProgress: 8,
      trend: "stable" as const,
    },
    {
      name: "Democratic Union",
      year: 2024,
      totalPromises: 78,
      fulfilled: 42,
      partial: 18,
      unfulfilled: 15,
      inProgress: 3,
      trend: "down" as const,
    },
  ];

  const mockPromises = [
    {
      title: "Universal Healthcare Access",
      category: "Healthcare",
      status: "fulfilled" as const,
      description: "Expand healthcare coverage to reach 95% of the population through subsidized insurance programs.",
      party: "Progressive Alliance",
      year: 2024,
      evidence: "Government Health Report 2024",
    },
    {
      title: "Renewable Energy Transition",
      category: "Environment",
      status: "progress" as const,
      description: "Transition to 60% renewable energy sources by 2025, including solar and wind infrastructure.",
      party: "National Reform Party",
      year: 2024,
      evidence: "Energy Ministry Update Q3 2024",
    },
    {
      title: "Education Reform Package",
      category: "Education",
      status: "partial" as const,
      description: "Increase education spending by 25% and modernize curriculum across all public schools.",
      party: "Democratic Union",
      year: 2024,
      evidence: "Education Budget Analysis 2024",
    },
    {
      title: "Infrastructure Modernization",
      category: "Infrastructure",
      status: "unfulfilled" as const,
      description: "Build 500km of new highways and modernize urban transit systems in major cities.",
      party: "Progressive Alliance",
      year: 2020,
      evidence: "Infrastructure Audit 2024",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      
      <section className="container mx-auto px-4 py-12">
        <SearchFilters />

        <div className="mt-12">
          <Tabs defaultValue="parties" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="parties">Parties</TabsTrigger>
              <TabsTrigger value="promises">Promises</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>
            
            <TabsContent value="parties" className="mt-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold">Party Performance</h2>
                <p className="text-muted-foreground">
                  Compare fulfillment rates across political parties
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {mockParties.map((party, index) => (
                  <PartyCard key={index} {...party} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="promises" className="mt-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold">Recent Promise Updates</h2>
                <p className="text-muted-foreground">
                  Track the latest status changes and evidence
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {mockPromises.map((promise, index) => (
                  <PromiseCard key={index} {...promise} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="analytics" className="mt-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold">Data Analytics</h2>
                <p className="text-muted-foreground">
                  Visualize promise fulfillment trends and patterns
                </p>
              </div>
              <FulfillmentChart />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <footer className="border-t bg-muted/30 py-12 mt-20">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>ManifestoTracker - Empowering Democratic Accountability</p>
          <p className="mt-2">Data-driven insights for informed citizenship</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
