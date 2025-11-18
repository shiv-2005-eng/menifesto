import { Button } from "@/components/ui/button";
import { Scale, Menu } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Scale className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">ManifestoTracker</span>
        </div>

        <div className="hidden md:flex md:items-center md:gap-6">
          <Button variant="ghost">Dashboard</Button>
          <Button variant="ghost">Parties</Button>
          <Button variant="ghost">Promises</Button>
          <Button variant="ghost">Analytics</Button>
          <Button variant="ghost">About</Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" className="hidden md:inline-flex">
            Sign In
          </Button>
          <Button className="hidden md:inline-flex">Get Started</Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
