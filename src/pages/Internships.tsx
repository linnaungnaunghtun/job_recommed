import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Briefcase,
  MapPin,
  Clock,
  DollarSign,
  Building,
  Search,
  Users,
  Calendar,
  ExternalLink,
  Heart,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";

interface Opportunity {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "internship" | "job";
  duration?: string;
  salary: string;
  remote: boolean;
  department: string;
  posted: string;
  description: string;
  requirements: string[];
  benefits: string[];
  companySize: string;
  industry: string;
}

const Internships = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("internships");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState<string | null>(null);
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);

  useEffect(() => {
    async function getJobs() {
      const { data: jobs } = await supabase.from("jobs").select("*");
      setJobs(jobs || []);
      setLoading(false);
    }
    getJobs();
  }, []);

  // Fetch applied jobs for the current user
  useEffect(() => {
    if (user) {
      fetchAppliedJobs();
    }
  }, [user]);

  const fetchAppliedJobs = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from("job_applications")
        .select("job_id")
        .eq("user_id", user.id);

      if (error) {
        console.error("Error fetching applied jobs:", error);
        return;
      }

      if (data) {
        const jobIds = data.map((item) => item.job_id);
        setAppliedJobs(jobIds);
      }
    } catch (err) {
      console.error("Error fetching applied jobs:", err);
    }
  };

  const applyForJob = async (
    jobId: string,
    jobTitle: string,
    companyName: string
  ) => {
    setApplying(jobId);

    try {
      const {
        data: { user: currentUser },
      } = await supabase.auth.getUser();

      if (!currentUser) {
        toast({
          title: "Authentication Required",
          description: "Please log in to apply for jobs",
          variant: "destructive",
        });
        return;
      }

      const { data, error } = await supabase
        .from("job_applications")
        .insert([
          {
            user_id: currentUser.id,
            job_id: jobId,
            job_title: jobTitle,
            company_name: companyName,
            application_date: new Date().toISOString().split("T")[0],
            status: "applied",
          },
        ])
        .select();

      if (error) {
        console.error("Application Error:", error.message);
        toast({
          title: "Application Failed",
          description: error.message,
          variant: "destructive",
        });
      } else {
        console.log("Application successful:", data);
        toast({
          title: "Successfully Applied!",
          description: `Your application for ${jobTitle} at ${companyName} has been submitted`,
        });
        setAppliedJobs((prev) => [...prev, jobId]);
      }
    } catch (err) {
      console.error("Unexpected error during application:", err);
      toast({
        title: "Application Failed",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setApplying(null);
    }
  };

  console.log(jobs);

  // Dynamically generate locations and departments from actual data
  const locations = [
    "All",
    ...Array.from(new Set(jobs.map((job) => job.location).filter(Boolean))),
  ];
  const departments = [
    "All",
    ...Array.from(new Set(jobs.map((job) => job.department).filter(Boolean))),
  ];

  const filteredOpportunities = jobs.filter((opp) => {
    const matchesType =
      activeTab === "internships"
        ? opp.type === "internship"
        : opp.type === "job";
    const matchesSearch =
      opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation =
      selectedLocation === "All" || opp.location.includes(selectedLocation);
    const matchesDepartment =
      selectedDepartment === "All" || opp.department === selectedDepartment;

    return matchesType && matchesSearch && matchesLocation && matchesDepartment;
  });

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Internships & Jobs
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover exciting opportunities to kickstart or advance your
              career with top companies.
            </p>

            {/* Authentication Notice */}
            {!user && (
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg max-w-2xl mx-auto">
                <div className="flex items-center space-x-2 text-blue-700">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-medium">
                    Sign in to apply for jobs and track your applications
                  </span>
                </div>
              </div>
            )}
          </div>

          {loading ? (
            // Loading State
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <h3 className="text-xl font-semibold mb-2">
                  Loading opportunities...
                </h3>
                <p className="text-muted-foreground">
                  Please wait while we fetch the latest opportunities for you.
                </p>
              </div>

              {/* Loading Skeleton Cards */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, index) => (
                  <Card key={index} className="animate-pulse">
                    <CardHeader className="pb-3">
                      <div className="space-y-3">
                        <div className="h-6 bg-muted rounded w-3/4"></div>
                        <div className="h-4 bg-muted rounded w-1/2"></div>
                        <div className="h-4 bg-muted rounded w-2/3"></div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="h-4 bg-muted rounded w-full"></div>
                        <div className="h-4 bg-muted rounded w-5/6"></div>
                        <div className="h-4 bg-muted rounded w-4/6"></div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-4 bg-muted rounded w-1/3"></div>
                        <div className="h-4 bg-muted rounded w-1/4"></div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-4 bg-muted rounded w-1/2"></div>
                        <div className="flex gap-2">
                          <div className="h-6 bg-muted rounded w-16"></div>
                          <div className="h-6 bg-muted rounded w-20"></div>
                        </div>
                      </div>
                      <div className="h-10 bg-muted rounded w-full"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            // Main Content when loaded
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger
                  value="internships"
                  className="flex items-center space-x-2"
                >
                  <Users className="w-4 h-4" />
                  <span>Internships</span>
                </TabsTrigger>
                <TabsTrigger
                  value="jobs"
                  className="flex items-center space-x-2"
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Full-time Jobs</span>
                </TabsTrigger>
              </TabsList>

              {/* Filters */}
              <div className="mb-8 space-y-4">
                {/* Search Bar */}
                <div className="relative max-w-md mx-auto">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search opportunities..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Location and Department Filters */}
                <div className="flex flex-wrap justify-center gap-4">
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-sm font-medium text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      Location
                    </span>
                    <Select
                      value={selectedLocation}
                      onValueChange={setSelectedLocation}
                    >
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select location" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Locations</SelectItem>
                        {locations.map((location) => (
                          <SelectItem key={location} value={location}>
                            {location}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                      <Briefcase className="w-4 h-4" />
                      Department
                    </span>
                    <Select
                      value={selectedDepartment}
                      onValueChange={setSelectedDepartment}
                    >
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Departments</SelectItem>
                        {departments.map((dept) => (
                          <SelectItem key={dept} value={dept}>
                            {dept}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <TabsContent value="internships" className="space-y-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredOpportunities.map((opportunity) => (
                    <OpportunityCard
                      key={opportunity.id}
                      opportunity={opportunity}
                      onApply={applyForJob}
                      isApplied={appliedJobs.includes(opportunity.id)}
                      isApplying={applying === opportunity.id}
                    />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="jobs" className="space-y-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredOpportunities.map((opportunity) => (
                    <OpportunityCard
                      key={opportunity.id}
                      opportunity={opportunity}
                      onApply={applyForJob}
                      isApplied={appliedJobs.includes(opportunity.id)}
                      isApplying={applying === opportunity.id}
                    />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          )}

          {/* No results - only show when not loading and no results */}
          {!loading && filteredOpportunities.length === 0 && (
            <div className="text-center py-12">
              <Briefcase className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">
                No opportunities found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your search criteria to see more results.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

const OpportunityCard = ({
  opportunity,
  onApply,
  isApplied,
  isApplying,
}: {
  opportunity: Opportunity;
  onApply: (jobId: string, jobTitle: string, companyName: string) => void;
  isApplied: boolean;
  isApplying: boolean;
}) => {
  // Parse requirements string into array (format: "Computer Science major; JavaScript knowledge; Git experience; Problem-solving skills")
  let requirements: string[] = [];
  if (Array.isArray(opportunity.requirements)) {
    requirements = opportunity.requirements;
  } else if (
    typeof opportunity.requirements === "string" &&
    opportunity.requirements
  ) {
    requirements = (opportunity.requirements as string)
      .split(";")
      .map((req) => req.trim())
      .filter(Boolean);
  }

  // Parse benefits string into array (format: "Mentorship program; Flexible hours; Learning budget; Team events")
  let benefits: string[] = [];
  if (Array.isArray(opportunity.benefits)) {
    benefits = opportunity.benefits;
  } else if (typeof opportunity.benefits === "string" && opportunity.benefits) {
    benefits = (opportunity.benefits as string)
      .split(";")
      .map((benefit) => benefit.trim())
      .filter(Boolean);
  }

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:scale-105 gradient-card h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg mb-1 group-hover:text-primary transition-colors">
              {opportunity.title}
            </CardTitle>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
              <Building className="w-4 h-4" />
              <span>{opportunity.company}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>{opportunity.location}</span>
              {opportunity.remote && (
                <Badge variant="secondary" className="text-xs">
                  Remote
                </Badge>
              )}
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Heart className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col">
        <div className="space-y-4 flex-1">
          <p className="text-sm text-muted-foreground line-clamp-3">
            {opportunity.description}
          </p>

          {/* Details */}
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <DollarSign className="w-4 h-4" />
                <span>{opportunity.salary}</span>
              </div>
              {opportunity.duration && (
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{opportunity.duration}</span>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-2 text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>Posted {opportunity.posted}</span>
            </div>
          </div>

          {/* Requirements Preview */}
          {requirements.length > 0 && (
            <div>
              <p className="text-sm font-medium mb-2">Key Requirements:</p>
              <div className="flex flex-wrap gap-1">
                {requirements.slice(0, 2).map((req, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {req}
                  </Badge>
                ))}
                {requirements.length > 2 && (
                  <Badge variant="outline" className="text-xs">
                    +{requirements.length - 2} more
                  </Badge>
                )}
              </div>
            </div>
          )}

          {/* Benefits Preview */}
          {benefits.length > 0 && (
            <div>
              <p className="text-sm font-medium mb-2">Benefits:</p>
              <div className="flex flex-wrap mb-3 gap-1">
                {benefits.map((benefit, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {benefit}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Apply Button - Always at bottom */}
        <div className="pt-4 border-t mt-auto">
          {isApplied ? (
            <div className="flex items-center justify-center space-x-2 text-green-600 py-2">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Applied</span>
            </div>
          ) : (
            <Button
              className="w-full group/btn"
              onClick={() =>
                onApply(opportunity.id, opportunity.title, opportunity.company)
              }
              disabled={isApplying}
            >
              {isApplying ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                  <span>Applying...</span>
                </div>
              ) : (
                <>
                  Apply Now
                  <ExternalLink className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default Internships;
