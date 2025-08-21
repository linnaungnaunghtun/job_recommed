import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import Navigation from "@/components/Navigation";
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
  skills: string[];
  image?: string;
}

const categories = [
  { name: "All", icon: BookOpen },
  { name: "Software Developer", icon: Code },
  { name: "Data Scientist", icon: BarChart3 },
  { name: "Cybersecurity Specialist", icon: Shield },
  { name: "Marketing Manager", icon: Megaphone },
  { name: "Business Analyst", icon: TrendingUp },
  { name: "HR Manager", icon: Users },
  { name: "Finance Analyst", icon: DollarSign },
  { name: "Network Engineer", icon: Network },
  { name: "Entrepreneur", icon: Rocket },
  { name: "Tech Consultant", icon: Settings },
  { name: "Project Manager", icon: FolderKanban },
];

const Courses = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [enrolling, setEnrolling] = useState<string | null>(null);
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);

  // Helper function to convert skills string to array
  const convertSkillsToArray = (skills) => {
    if (!skills) return [];
    if (Array.isArray(skills)) return skills;
    if (typeof skills === "string") {
      try {
        // Try to parse as JSON first
        const parsed = JSON.parse(skills);
        if (Array.isArray(parsed)) return parsed;
      } catch {
        // If not JSON, try to split by comma or other delimiters
        if (skills.includes(",")) {
          return skills
            .split(",")
            .map((skill) => skill.trim())
            .filter((skill) => skill);
        }
        if (skills.includes(";")) {
          return skills
            .split(";")
            .map((skill) => skill.trim())
            .filter((skill) => skill);
        }
        // If single skill, return as array with one item
        if (skills.trim()) {
          return [skills.trim()];
        }
      }
    }
    return [];
  };

  useEffect(() => {
    async function getCourses() {
      try {
        setLoading(true);
        setError(null);

        const { data: courses, error: supabaseError } = await supabase
          .from("courses")
          .select("*");

        if (supabaseError) {
          console.error("Error fetching courses:", supabaseError);
          setError(supabaseError.message);
          return;
        }

        if (courses && courses.length > 0) {
          // Convert skills to arrays for each course
          const convertedCourses = courses.map((course) => ({
            ...course,
            skills: convertSkillsToArray(course.skills),
          }));
          setCourses(convertedCourses);
        } else {
          setCourses([]);
        }
      } catch (err) {
        console.error("Unexpected error:", err);
        setError("An unexpected error occurred while fetching courses");
      } finally {
        setLoading(false);
      }
    }

    getCourses();
  }, []);

  // Fetch enrolled courses for the current user
  useEffect(() => {
    if (user) {
      fetchEnrolledCourses();
    }
  }, [user]);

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

  const enrollInCourse = async (courseId: string, courseTitle: string) => {
    setEnrolling(courseId);

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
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
            user_id: user.id,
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

  console.log(courses);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<string>("All");

  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      selectedCategory === "All" || course.category === selectedCategory;
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.skills.some((skill) =>
        skill.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchesLevel =
      selectedLevel === "All" || course.level === selectedLevel;

    return matchesCategory && matchesSearch && matchesLevel;
  });

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Available Courses
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Enhance your skills with our comprehensive courses designed by
              industry experts.
            </p>

            {/* Authentication Notice */}
            {!user && (
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg max-w-2xl mx-auto">
                <div className="flex items-center space-x-2 text-blue-700">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-medium">
                    Sign in to enroll in courses and track your progress
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Search and Filters */}
          <div className="mb-8 space-y-4">
            {/* Search Bar */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search courses or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <Button
                    key={category.name}
                    variant={
                      selectedCategory === category.name ? "default" : "outline"
                    }
                    onClick={() => setSelectedCategory(category.name)}
                    className="flex items-center space-x-2"
                    size="sm"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{category.name}</span>
                  </Button>
                );
              })}
            </div>

            {/* Level Filter */}
            <div className="flex justify-center gap-2">
              {["All", "Beginner", "Intermediate", "Advanced"].map((level) => (
                <Button
                  key={level}
                  variant={selectedLevel === level ? "secondary" : "ghost"}
                  onClick={() => setSelectedLevel(level)}
                  size="sm"
                >
                  {level}
                </Button>
              ))}
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-16">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold mb-2">Loading Courses...</h3>
              <p className="text-muted-foreground">
                Please wait while we fetch the latest courses
              </p>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="text-center py-16">
              <div className="w-16 h-16 mx-auto mb-4 text-red-500">
                <svg fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-red-600">
                Error Loading Courses
              </h3>
              <p className="text-muted-foreground mb-4">{error}</p>
              <Button
                onClick={() => window.location.reload()}
                variant="outline"
                size="sm"
              >
                Try Again
              </Button>
            </div>
          )}

          {/* Courses Grid */}
          {!loading && !error && (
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

                  <CardContent className="flex-1 flex flex-col">
                    <div className="space-y-4 flex-1">
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {course.description}
                      </p>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-1">
                        {course.skills.slice(0, 3).map((skill, index) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            className="text-xs"
                          >
                            {skill}
                          </Badge>
                        ))}
                        {course.skills.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{course.skills.length - 3}
                          </Badge>
                        )}
                      </div>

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
                    <div className="flex items-center justify-between pt-3 border-t mt-4">
                      <div className="text-2xl font-bold text-primary">
                        {course.price}
                      </div>
                      {enrolledCourses.includes(course.id) ? (
                        <div className="flex items-center space-x-2 text-green-600">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm font-medium">Enrolled</span>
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
          )}

          {/* No results */}
          {!loading && !error && filteredCourses.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">No courses found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search criteria or browse all available
                courses.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Courses;
