import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Briefcase, MapPin, Clock, DollarSign, Building2, ArrowLeft, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import ApplicationForm from "@/components/ApplicationForm";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  category: string;
  salary_range: string | null;
  description: string;
  requirements: string;
  benefits: string | null;
  application_email: string | null;
  application_url: string | null;
  created_at: string;
}

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .eq("id", id)
        .eq("is_active", true)
        .single();

      if (error) throw error;
      setJob(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load job details",
        variant: "destructive",
      });
      navigate("/jobs");
    } finally {
      setLoading(false);
    }
  };

  const handleExternalApplication = () => {
    if (job?.application_url) {
      window.open(job.application_url, "_blank");
    } else if (job?.application_email) {
      window.location.href = `mailto:${job.application_email}?subject=Application for ${job.title}`;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading job details...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!job) return null;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-br from-accent/10 via-background to-secondary/10">
        <div className="container py-12">
          <Button 
            variant="ghost" 
            onClick={() => navigate("/jobs")}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Jobs
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary">{job.type}</Badge>
                    <Badge>{job.category}</Badge>
                  </div>
                  <CardTitle className="text-3xl">{job.title}</CardTitle>
                  <CardDescription className="flex items-center gap-2 text-lg">
                    <Building2 className="h-5 w-5" />
                    {job.company}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {job.location}
                    </div>
                    {job.salary_range && (
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        {job.salary_range}
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Posted {new Date(job.created_at).toLocaleDateString()}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Job Description</h3>
                    <p className="text-muted-foreground whitespace-pre-wrap">{job.description}</p>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-xl font-semibold mb-3">Requirements</h3>
                    <p className="text-muted-foreground whitespace-pre-wrap">{job.requirements}</p>
                  </div>

                  {job.benefits && (
                    <>
                      <Separator />
                      <div>
                        <h3 className="text-xl font-semibold mb-3">Benefits</h3>
                        <p className="text-muted-foreground whitespace-pre-wrap">{job.benefits}</p>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-6">
                <CardHeader>
                  <CardTitle>Apply for this position</CardTitle>
                  <CardDescription>Submit your application now</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {!showApplicationForm ? (
                    <>
                      <Button 
                        className="w-full" 
                        onClick={() => setShowApplicationForm(true)}
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Apply Now
                      </Button>
                      
                      {(job.application_url || job.application_email) && (
                        <>
                          <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                              <span className="w-full border-t" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                              <span className="bg-card px-2 text-muted-foreground">Or</span>
                            </div>
                          </div>

                          <Button 
                            variant="outline" 
                            className="w-full"
                            onClick={handleExternalApplication}
                          >
                            {job.application_url ? "Apply on Company Website" : "Email Application"}
                          </Button>
                        </>
                      )}

                      <div className="pt-4 border-t">
                        <h4 className="font-semibold mb-2">About the company</h4>
                        <p className="text-sm text-muted-foreground">{job.company}</p>
                      </div>
                    </>
                  ) : (
                    <ApplicationForm 
                      jobId={job.id} 
                      onSuccess={() => {
                        setShowApplicationForm(false);
                        toast({
                          title: "Application submitted!",
                          description: "Your application has been sent successfully",
                        });
                      }}
                      onCancel={() => setShowApplicationForm(false)}
                    />
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default JobDetail;
