import { Layout } from "@/components/layout/Layout";
import { JOBS } from "@/lib/mock-data";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, IndianRupee, Globe, Share2, ArrowLeft, Building2, CheckCircle2 } from "lucide-react";
import NotFound from "./not-found";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export default function JobDetails() {
  const { id } = useParams();
  const job = JOBS.find(j => j.id === id);
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const { toast } = useToast();

  if (!job) return <NotFound />;

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setIsApplyOpen(false);
    toast({
      title: "Application Sent!",
      description: `You have successfully applied for ${job.title} at ${job.company}.`,
    });
  };

  return (
    <Layout>
      <div className="bg-muted/30 border-b">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <Link href="/jobs" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-1" /> Back to Jobs
          </Link>
          
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div className="flex gap-4 items-center">
              <div className="h-16 w-16 md:h-20 md:w-20 rounded-xl bg-white shadow-sm border flex items-center justify-center text-2xl font-bold text-primary">
                {job.logo}
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold font-heading text-foreground">{job.title}</h1>
                <div className="flex items-center gap-2 text-muted-foreground mt-1">
                  <Building2 className="h-4 w-4" />
                  <span className="font-medium">{job.company}</span>
                  <span className="text-muted-foreground/50 mx-1">•</span>
                  <Badge variant="outline" className="rounded-sm">{job.category}</Badge>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 w-full md:w-auto">
               <Button variant="outline" className="flex-1 md:flex-none">
                 <Share2 className="h-4 w-4 mr-2" /> Share
               </Button>
               <Button size="lg" className="flex-1 md:flex-none" onClick={() => setIsApplyOpen(true)}>
                 Apply Now
               </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <section>
              <h2 className="text-xl font-bold mb-4">Job Description</h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {job.description}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4">Requirements</h2>
              <ul className="space-y-3">
                {job.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6 space-y-4">
                <h3 className="font-bold text-lg mb-2">Job Overview</h3>
                
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Location</p>
                    <p className="font-medium">{job.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Job Type</p>
                    <p className="font-medium">{job.type}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <IndianRupee className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Salary</p>
                    <p className="font-medium">{job.salary}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Posted</p>
                    <p className="font-medium">{job.postedAt}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2">About {job.company}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  We are a leading company in the industry focusing on innovation and growth. Join our team to make an impact.
                </p>
                <Button variant="link" className="p-0 h-auto text-primary">Visit Website &rarr;</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Dialog open={isApplyOpen} onOpenChange={setIsApplyOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Apply to {job.company}</DialogTitle>
            <DialogDescription>
              Submit your application for the {job.title} position.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleApply} className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="first-name">First name</Label>
                <Input id="first-name" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="last-name">Last name</Label>
                <Input id="last-name" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="resume">Resume (PDF)</Label>
              <Input id="resume" type="file" accept=".pdf" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cover-letter">Cover Letter (Optional)</Label>
              <Textarea id="cover-letter" placeholder="Why are you a good fit?" />
            </div>
            <DialogFooter>
               <Button type="button" variant="outline" onClick={() => setIsApplyOpen(false)}>Cancel</Button>
               <Button type="submit">Submit Application</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
