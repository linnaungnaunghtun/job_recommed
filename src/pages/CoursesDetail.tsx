import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BookOpen,
  Clock,
  Users,
  Star,
  Filter,
  Search,
  Code,
  BarChart3,
  Briefcase,
  DollarSign,
  PlayCircle,
  Network,
  Shield,
  Megaphone,
  Cloud,
  TrendingUp,
  Rocket,
  Settings,
  FolderKanban,
  GraduationCap,
  TrendingUp as TrendingUpIcon,
  Building,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Upload,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import Navigation from "@/components/Navigation";
import { careers, getCareerById } from "@/data/careers";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";

interface Course {
  id: string;
  title: string;
  category: string;
  instructor: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  rating: number;
  students: number;
  price: string;
  description: string;
  image?: string;
}

interface Job {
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

const categories = [
  { name: "All", icon: BookOpen },
  { name: "Software Developer", icon: Code },
  { name: "Data Scientist", icon: BarChart3 },
  { name: "Cybersecurity Specialist", icon: Shield },
  { name: "Marketing Manager", icon: Megaphone },
  { name: "Business Analyst", icon: TrendingUp },
  { name: "HR Manager", icon: Users },
  { name: "Fin", icon: Cloud },
  { name: "Network Engineer", icon: Network },
  { name: "Entrepreneur", icon: Rocket },
  { name: "Tech Consultant", icon: Settings },
  { name: "Project Manager", icon: FolderKanban },
];

const CoursesDetail = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("courses");
  const [courses, setCourses] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState<string | null>(null);
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);
  const [enrolling, setEnrolling] = useState<string | null>(null);
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function getData() {
      // Fetch courses
      const { data: coursesData } = await supabase.from("courses").select("*");
      setCourses(coursesData || []);

      // Fetch jobs
      const { data: jobsData } = await supabase.from("jobs").select("*");
      setJobs(jobsData || []);

      setLoading(false);
    }

    getData();
  }, []);

  // Fetch applied jobs and enrolled courses for the current user
  useEffect(() => {
    if (user) {
      fetchAppliedJobs();
      fetchEnrolledCourses();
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

  const fetchEnrolledCourses = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from("course_apply")
        .select("course_id")
        .eq("user_id", user.id);

      if (error) {
        console.error("Error fetching enrolled courses:", error);
        return;
      }

      if (data) {
        const courseIds = data.map((item) => item.course_id);
        setEnrolledCourses(courseIds);
      }
    } catch (err) {
      console.error("Error fetching enrolled courses:", err);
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

  const enrollInCourse = async (courseId: string, courseTitle: string) => {
    setEnrolling(courseId);

    try {
      const {
        data: { user: currentUser },
      } = await supabase.auth.getUser();

      if (!currentUser) {
        toast({
          title: "Authentication Required",
          description: "Please log in to enroll in courses",
          variant: "destructive",
        });
        return;
      }

      const { data, error } = await supabase
        .from("course_apply")
        .insert([
          {
            user_id: currentUser.id,
            course_id: courseId,
            course_title: courseTitle,
            enrollment_date: new Date().toISOString().split("T")[0],
            status: "enrolled",
          },
        ])
        .select();

      if (error) {
        console.error("Enrollment Error:", error.message);
        toast({
          title: "Enrollment Failed",
          description: error.message,
          variant: "destructive",
        });
      } else {
        console.log("Enrollment successful:", data);
        toast({
          title: "Successfully Enrolled!",
          description: `You are now enrolled in ${courseTitle}`,
        });
        setEnrolledCourses((prev) => [...prev, courseId]);
      }
    } catch (err) {
      console.error("Unexpected error during enrollment:", err);
      toast({
        title: "Enrollment Failed",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setEnrolling(null);
    }
  };

  // Get category from URL path
  const getCategoryFromUrl = () => {
    const path = window.location.pathname;
    if (path.endsWith("/s")) return "Software Developer";
    if (path.endsWith("/d")) return "Data Scientist";
    if (path.endsWith("/c")) return "Cybersecurity Specialist";
    if (path.endsWith("/m")) return "Marketing Manager";
    if (path.endsWith("/b")) return "Business Analyst";
    if (path.endsWith("/h")) return "HR Manager";
    if (path.endsWith("/f")) return "Finance Analyst";
    if (path.endsWith("/n")) return "Network Engineer";
    if (path.endsWith("/e")) return "Entrepreneur";
    if (path.endsWith("/t")) return "Tech Consultant";
    if (path.endsWith("/p")) return "Project Manager";
    return "All";
  };

  const [selectedCategory, setSelectedCategory] = useState(
    getCategoryFromUrl()
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<string>("All");

  // Update selected category when URL changes
  useEffect(() => {
    setSelectedCategory(getCategoryFromUrl());
  }, []);

  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      selectedCategory === "All" || course.category === selectedCategory;
    const matchesSearch = course.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesLevel =
      selectedLevel === "All" || course.level === selectedLevel;

    return matchesCategory && matchesSearch && matchesLevel;
  });

  const filteredJobs = jobs.filter((job) => {
    const matchesCategory =
      selectedCategory === "All" || job.department === selectedCategory;
    const matchesSearch = job.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      {/* <Navigation /> */}
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Back to Home Button */}
          <Button
            variant="ghost"
            className="mb-8 hover:bg-primary/10 hover:text-primary transition-colors"
            onClick={() => navigate("/")}
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Button>

          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {selectedCategory === "All"
                ? "Courses & Jobs"
                : `${selectedCategory} - Courses & Jobs`}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {selectedCategory === "All"
                ? "Enhance your skills with our comprehensive courses and discover exciting career opportunities."
                : `Explore ${selectedCategory.toLowerCase()} courses and job opportunities to advance your career.`}
            </p>

            {/* Authentication Notice */}
            {!user && (
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg max-w-2xl mx-auto">
                <div className="flex items-center space-x-2 text-blue-700">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-medium">
                    Sign in to enroll in courses, apply for jobs, and track your
                    progress
                  </span>
                </div>
              </div>
            )}
            {selectedCategory !== "All" && (
              <div className="mt-4">
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  {selectedCategory}
                </Badge>
              </div>
            )}
          </div>

          {/* Career Roadmap Section */}
          {selectedCategory !== "All" &&
            (() => {
              const careerInfo = careers.find(
                (career) => career.title === selectedCategory
              );
              if (!careerInfo) return null;

              return (
                <div className="mb-12">
                  <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
                    <CardContent className="p-8">
                      <div className="grid md:grid-cols-2 gap-8">
                        {/* Left Column - Career Overview */}
                        <div className="space-y-6">
                          <div>
                            <h2 className="text-2xl font-bold mb-3 text-foreground">
                              {careerInfo.title} Career Roadmap
                            </h2>
                            <p className="text-muted-foreground leading-relaxed">
                              {careerInfo.description}
                            </p>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-4 bg-background rounded-lg border">
                              <DollarSign className="w-8 h-8 mx-auto mb-2 text-primary" />
                              <p className="text-sm text-muted-foreground">
                                Average Salary
                              </p>
                              <p className="text-lg font-bold text-foreground">
                                {careerInfo.averageSalary}
                              </p>
                            </div>
                            <div className="text-center p-4 bg-background rounded-lg border">
                              <TrendingUpIcon className="w-8 h-8 mx-auto mb-2 text-primary" />
                              <p className="text-sm text-muted-foreground">
                                Job Growth
                              </p>
                              <p className="text-lg font-bold text-foreground">
                                {careerInfo.jobGrowth}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Right Column - Skills & Education */}
                        <div className="space-y-6">
                          {/* Key Skills */}
                          <div>
                            <h3 className="text-lg font-semibold mb-3 text-foreground">
                              Key Skills
                            </h3>
                            <div className="space-y-4">
                              <div>
                                <h4 className="text-sm font-medium text-muted-foreground mb-2">
                                  Technical Skills
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                  {careerInfo.keySkills.technical
                                    .slice(0, 3)
                                    .map((skill, index) => (
                                      <Badge
                                        key={index}
                                        variant="outline"
                                        className="text-xs"
                                      >
                                        {skill.split(" ").slice(0, 3).join(" ")}
                                        ...
                                      </Badge>
                                    ))}
                                </div>
                              </div>
                              <div>
                                <h4 className="text-sm font-medium text-muted-foreground mb-2">
                                  Soft Skills
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                  {careerInfo.keySkills.soft
                                    .slice(0, 3)
                                    .map((skill, index) => (
                                      <Badge
                                        key={index}
                                        variant="secondary"
                                        className="text-xs"
                                      >
                                        {skill.split(" ").slice(0, 3).join(" ")}
                                        ...
                                      </Badge>
                                    ))}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Education */}
                          <div>
                            <h3 className="text-lg font-semibold mb-3 text-foreground">
                              Education Path
                            </h3>
                            <div className="flex items-start gap-3">
                              <GraduationCap className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                {careerInfo.education}
                              </p>
                            </div>
                          </div>

                          {/* Top Companies */}
                          <div>
                            <h3 className="text-lg font-semibold mb-3 text-foreground">
                              Top Companies
                            </h3>
                            <div className="flex flex-wrap gap-2">
                              {careerInfo.topCompanies.map((company, index) => (
                                <Badge
                                  key={index}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  <Building className="w-3 h-3 mr-1" />
                                  {company}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              );
            })()}

          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger
                value="courses"
                className="flex items-center space-x-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>Courses</span>
              </TabsTrigger>
              <TabsTrigger value="jobs" className="flex items-center space-x-2">
                <Briefcase className="w-4 h-4" />
                <span>Jobs</span>
              </TabsTrigger>
            </TabsList>

            {/* Search Bar */}
            <div className="mb-8">
              <div className="relative max-w-md mx-auto">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search courses and jobs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <TabsContent value="courses" className="space-y-6">
              {/* Courses Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredCourses.map((course) => (
                  <Card
                    key={course.id}
                    className="group hover:shadow-lg transition-all duration-300 hover:scale-105 gradient-card flex flex-col h-full"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <Badge
                          variant="outline"
                          className={`mb-2 ${
                            course.level === "Beginner"
                              ? "border-green-500 text-green-700"
                              : course.level === "Intermediate"
                              ? "border-orange-500 text-orange-700"
                              : "border-red-500 text-red-700"
                          }`}
                        >
                          {course.level}
                        </Badge>
                        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{course.rating}</span>
                        </div>
                      </div>
                      <CardTitle className="text-lg line-clamp-2 group-hover:text-primary transition-colors">
                        {course.title}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        by {course.instructor}
                      </p>
                    </CardHeader>

                    <CardContent className="space-y-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-4">
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {course.description}
                        </p>

                        {/* Course Stats */}
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>{course.duration}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Users className="w-4 h-4" />
                              <span>{course.students.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Price and CTA - Always at bottom */}
                      <div className="flex items-center justify-between pt-3 border-t mt-auto">
                        <div className="text-2xl font-bold text-primary">
                          {course.price}
                        </div>
                        {enrolledCourses.includes(course.id) ? (
                          <div className="flex items-center space-x-2 text-green-600">
                            <CheckCircle className="w-4 h-4" />
                            <span className="text-sm font-medium">
                              Enrolled
                            </span>
                          </div>
                        ) : (
                          <Button
                            size="sm"
                            className="group/btn"
                            onClick={() =>
                              enrollInCourse(course.id, course.title)
                            }
                            disabled={enrolling === course.id}
                          >
                            {enrolling === course.id ? (
                              <div className="flex items-center space-x-2">
                                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                                <span>Enrolling...</span>
                              </div>
                            ) : (
                              <>
                                <PlayCircle className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                                Enroll Now
                              </>
                            )}
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* No courses results */}
              {filteredCourses.length === 0 && (
                <div className="text-center py-12">
                  <BookOpen className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">
                    No courses found
                  </h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search criteria or browse all available
                    courses.
                  </p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="jobs" className="space-y-6">
              {/* Jobs Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredJobs.map((job) => (
                  <Card
                    key={job.id}
                    className="group hover:shadow-lg transition-all duration-300 hover:scale-105 gradient-card h-full flex flex-col"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg mb-1 group-hover:text-primary transition-colors">
                            {job.title}
                          </CardTitle>
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                            <Briefcase className="w-4 h-4" />
                            <span>{job.company}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <Network className="w-4 h-4" />
                            <span>{job.location}</span>
                            {job.remote && (
                              <Badge variant="secondary" className="text-xs">
                                Remote
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="flex-1 flex flex-col">
                      <div className="space-y-4 flex-1">
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {job.description}
                        </p>

                        {/* Job Details */}
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 text-muted-foreground">
                              <DollarSign className="w-4 h-4" />
                              <span>{job.salary}</span>
                            </div>
                            {job.duration && (
                              <div className="flex items-center space-x-2 text-muted-foreground">
                                <Clock className="w-4 h-4" />
                                <span>{job.duration}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Apply Button - Always at bottom */}
                      <div className="pt-4 border-t mt-auto">
                        {appliedJobs.includes(job.id) ? (
                          <div className="flex items-center justify-center space-x-2 text-green-600 py-2">
                            <CheckCircle className="w-5 h-5" />
                            <span className="font-medium">Applied</span>
                          </div>
                        ) : (
                          <Button
                            className="w-full group/btn"
                            onClick={() =>
                              applyForJob(job.id, job.title, job.company)
                            }
                            disabled={applying === job.id}
                          >
                            {applying === job.id ? (
                              <div className="flex items-center space-x-2">
                                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                                <span>Applying...</span>
                              </div>
                            ) : (
                              <>
                                Apply Now
                                <Upload className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                              </>
                            )}
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* No jobs results */}
              {filteredJobs.length === 0 && (
                <div className="text-center py-12">
                  <Briefcase className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">No jobs found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search criteria or browse all available
                    jobs.
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
};

export default CoursesDetail;
