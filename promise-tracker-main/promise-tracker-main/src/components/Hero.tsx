import { Button } from "@/components/ui/button";
import { Search, TrendingUp, Scale } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-secondary/30 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Scale className="h-4 w-4" />
            Political Accountability Platform
          </div>
          
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Promises Made.
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Promises Kept?
            </span>
          </h1>
          
          <p className="mb-10 text-lg text-muted-foreground md:text-xl">
            Analyze and compare political manifestos against real-world performance. 
            Track promises, measure fulfillment, and make informed democratic decisions with data-driven insights.
          </p>
          
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="gap-2">
              <Search className="h-5 w-5" />
              Explore Manifestos
            </Button>
            <Button size="lg" variant="outline" className="gap-2">
              <TrendingUp className="h-5 w-5" />
              View Analytics
            </Button>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-lg bg-card p-6 shadow-md">
            <div className="mb-2 text-3xl font-bold text-primary">1,247</div>
            <div className="text-sm text-muted-foreground">Promises Tracked</div>
          </div>
          <div className="rounded-lg bg-card p-6 shadow-md">
            <div className="mb-2 text-3xl font-bold text-accent">24</div>
            <div className="text-sm text-muted-foreground">Political Parties</div>
          </div>
          <div className="rounded-lg bg-card p-6 shadow-md">
            <div className="mb-2 text-3xl font-bold text-info">15</div>
            <div className="text-sm text-muted-foreground">Elections Analyzed</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
