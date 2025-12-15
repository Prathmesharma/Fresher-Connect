import { Layout } from "@/components/layout/Layout";
import { JobCard } from "@/components/JobCard";
import { JOBS, CATEGORIES } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Search, Filter, X, Briefcase } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Jobs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  
  // Filter Logic
  const filteredJobs = JOBS.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(job.category);
    return matchesSearch && matchesCategory;
  });

  const handleCategoryChange = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const FilterSection = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-4">Job Type</h3>
        <div className="space-y-2">
          {["Full-time", "Part-time", "Internship", "Contract"].map(type => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox id={`type-${type}`} />
              <Label htmlFor={`type-${type}`}>{type}</Label>
            </div>
          ))}
        </div>
      </div>
      <Separator />
      <div>
        <h3 className="font-semibold mb-4">Categories</h3>
        <div className="space-y-2">
          {CATEGORIES.map(category => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox 
                id={`cat-${category}`} 
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => handleCategoryChange(category)}
              />
              <Label htmlFor={`cat-${category}`}>{category}</Label>
            </div>
          ))}
        </div>
      </div>
      <Separator />
      <div>
        <h3 className="font-semibold mb-4">Experience Level</h3>
        <div className="space-y-2">
          {["Fresher", "0-1 Years", "1-2 Years"].map(level => (
            <div key={level} className="flex items-center space-x-2">
              <Checkbox id={`exp-${level}`} />
              <Label htmlFor={`exp-${level}`}>{level}</Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <Layout>
      <div className="bg-secondary/30 py-12 border-b">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-3xl font-bold mb-4">Find Your Dream Job</h1>
          <div className="flex gap-2 max-w-2xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Search by title, company, or keywords..." 
                className="pl-10 bg-background"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button className="hidden md:flex">Search</Button>
            
            {/* Mobile Filter Button */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="md:hidden">
                  <Filter className="h-4 w-4 mr-2" /> Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="py-4">
                  <h2 className="text-lg font-bold mb-6">Filters</h2>
                  <FilterSection />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden md:block w-64 shrink-0 space-y-6">
            <div className="sticky top-24">
               <div className="flex items-center justify-between mb-4">
                 <h2 className="font-bold text-lg">Filters</h2>
                 {selectedCategories.length > 0 && (
                   <Button variant="ghost" size="sm" className="h-auto p-0 text-muted-foreground hover:text-destructive" onClick={() => setSelectedCategories([])}>
                     Clear
                   </Button>
                 )}
               </div>
               <FilterSection />
            </div>
          </aside>

          {/* Job List */}
          <div className="flex-1">
            <div className="mb-4 text-muted-foreground">
              Showing {filteredJobs.length} jobs
            </div>
            
            {filteredJobs.length > 0 ? (
              <div className="grid gap-4">
                {filteredJobs.map(job => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-muted/20 rounded-xl border border-dashed">
                <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-bold">No jobs found</h3>
                <p className="text-muted-foreground">Try adjusting your search filters.</p>
                <Button variant="link" onClick={() => {setSearchTerm(""); setSelectedCategories([]);}}>Clear all filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
