import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Briefcase } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Briefcase className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold font-heading tracking-tight text-foreground">Freshings</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link href="/jobs" className={`text-sm font-medium transition-colors hover:text-primary ${isActive('/jobs') ? 'text-primary' : 'text-muted-foreground'}`}>
              Find Jobs
            </Link>
            <Link href="/companies" className={`text-sm font-medium transition-colors hover:text-primary ${isActive('/companies') ? 'text-primary' : 'text-muted-foreground'}`}>
              Companies
            </Link>
            <Link href="/resources" className={`text-sm font-medium transition-colors hover:text-primary ${isActive('/resources') ? 'text-primary' : 'text-muted-foreground'}`}>
              Resources
            </Link>
          </div>

          <div className="hidden md:flex md:items-center md:space-x-4">
            <Link href="/auth">
              <Button variant="ghost" className="text-sm font-medium">Log In</Button>
            </Link>
            <Link href="/auth?tab=signup">
              <Button className="text-sm font-medium bg-primary hover:bg-primary/90">Sign Up</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-foreground"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t bg-background">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <Link href="/jobs" className="block text-sm font-medium py-2 hover:text-primary" onClick={() => setIsOpen(false)}>
              Find Jobs
            </Link>
            <Link href="/companies" className="block text-sm font-medium py-2 hover:text-primary" onClick={() => setIsOpen(false)}>
              Companies
            </Link>
            <Link href="/resources" className="block text-sm font-medium py-2 hover:text-primary" onClick={() => setIsOpen(false)}>
              Resources
            </Link>
            <div className="pt-4 flex flex-col space-y-2">
              <Link href="/auth">
                <Button variant="outline" className="w-full justify-center" onClick={() => setIsOpen(false)}>Log In</Button>
              </Link>
              <Link href="/auth?tab=signup">
                <Button className="w-full justify-center" onClick={() => setIsOpen(false)}>Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
