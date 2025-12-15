import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Briefcase, TrendingUp, Users, Building2 } from "lucide-react";
import { JOBS, CATEGORIES } from "@/lib/mock-data";
import { JobCard } from "@/components/JobCard";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/diverse_group_of_happy_young_professionals_in_a_modern_bright_office.png";
import { motion } from "framer-motion";

export default function Home() {
  const featuredJobs = JOBS.slice(0, 4);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-24 md:pb-32 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6 z-10"
            >
              <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-2">
                #1 Job Portal for Freshers
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                Launch Your Career <br />
                <span className="text-primary">With Confidence</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Connect with top companies hiring fresh graduates. No experience? No problem. Find internships and entry-level jobs tailored for you.
              </p>
              
              <div className="bg-white p-2 rounded-xl shadow-lg border border-border/50 max-w-md flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input 
                    placeholder="Job title or skill..." 
                    className="pl-10 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none"
                  />
                </div>
                <Button size="lg" className="shrink-0">Search Jobs</Button>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                <span className="flex items-center gap-1"><TrendingUp className="h-4 w-4 text-primary" /> 500+ New Jobs</span>
                <span className="flex items-center gap-1"><Users className="h-4 w-4 text-primary" /> 10k+ Candidates</span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-3xl opacity-50"></div>
              <img 
                src={heroImage} 
                alt="Young professionals working" 
                className="relative rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-border/50 hidden md:block animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500 fill-mode-forwards">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Briefcase className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Hired!</p>
                    <p className="text-xs text-muted-foreground">Just now</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Explore Opportunities</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Browse jobs by category to find the perfect role that matches your skills and interests.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CATEGORIES.map((category, index) => (
              <Link key={index} href={`/jobs?category=${category}`} className="group bg-background hover:bg-primary hover:text-primary-foreground p-6 rounded-xl border border-border hover:border-primary transition-all duration-300 flex flex-col items-center justify-center text-center gap-3 shadow-sm hover:shadow-lg">
                <div className="p-3 bg-secondary group-hover:bg-white/20 rounded-lg transition-colors">
                  <Briefcase className="h-6 w-6 group-hover:text-white text-primary transition-colors" />
                </div>
                <span className="font-semibold">{category}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Jobs</h2>
              <p className="text-muted-foreground">Top opportunities selected for you.</p>
            </div>
            <Link href="/jobs">
              <Button variant="outline">View All Jobs</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">How Freshings Works</h2>
            <p className="text-muted-foreground">Get hired in three simple steps.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center px-4">
            <div className="relative">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-primary border border-primary/20">1</div>
              <h3 className="text-xl font-bold mb-3">Create Account</h3>
              <p className="text-muted-foreground">Sign up and build your professional profile to showcase your skills.</p>
            </div>
            <div className="relative">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-primary border border-primary/20">2</div>
              <h3 className="text-xl font-bold mb-3">Search Jobs</h3>
              <p className="text-muted-foreground">Browse through thousands of fresh graduate jobs and internships.</p>
            </div>
            <div className="relative">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-6 text-2xl font-bold text-primary border border-primary/20">3</div>
              <h3 className="text-xl font-bold mb-3">Get Hired</h3>
              <p className="text-muted-foreground">Apply to jobs with one click and get ready for your interview.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-primary rounded-3xl p-8 md:p-16 text-center text-primary-foreground relative overflow-hidden">
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <h2 className="text-3xl md:text-5xl font-bold">Ready to start your career?</h2>
              <p className="text-primary-foreground/80 text-lg">Join thousands of fresh graduates who found their first job through Freshings.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/auth?tab=signup">
                  <Button size="lg" variant="secondary" className="text-primary font-bold">Create Free Account</Button>
                </Link>
                <Link href="/jobs">
                  <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">Browse Jobs</Button>
                </Link>
              </div>
            </div>
            
            {/* Abstract Background Shapes */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
