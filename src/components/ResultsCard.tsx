import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  RefreshCw,
  TrendingUp,
  Users,
  Shield,
  Code,
  DollarSign,
  MapPin,
} from "lucide-react";
import { Question } from "./CareerQuestionnaire";

interface ResultsCardProps {
  answers: Record<number, string>;
  questions: Question[];
  onRestart: () => void;
}

const careerPaths = {
  technical: {
    title: "Software Developer",
    titleCourseLink: "/courses/s",
    secondaryTitle: "Data Scientist",
    secondaryCourseLink: "/courses/d",
    icon: Code,
    description:
      "Build innovative software solutions and applications that solve real-world problems.",
    salary: "$70,000 - $180,000",
    location: "Remote/Office",
    growth: "22% growth",
    skills: [
      "Programming",
      "Problem Solving",
      "System Design",
      "Database Management",
    ],
    color: "bg-gradient-primary",
  },
  leadership: {
    title: "Project Manager",
    titleCourseLink: "/courses/p",
    secondaryTitle: "HR Manager",
    secondaryCourseLink: "/courses/h",
    tertiaryTitle: "Entrepreneur",
    tertiaryCourseLink: "/courses/e",
    icon: Users,
    description:
      "Lead teams and drive successful project delivery through strategic planning and collaboration.",
    salary: "$85,000 - $200,000",
    location: "Office/Hybrid",
    growth: "8% growth",
    skills: [
      "Leadership",
      "Communication",
      "Strategic Planning",
      "Team Building",
    ],
    color: "bg-gradient-secondary",
  },
  business: {
    title: "Business Analyst",
    titleCourseLink: "/courses/b",
    secondaryTitle: "Marketing Manager",
    secondaryCourseLink: "/courses/m",
    tertiaryTitle: "Finance Analyst",
    tertiaryCourseLink: "/courses/f",
    icon: TrendingUp,
    description:
      "Analyze market trends and business data to drive strategic decision-making and growth.",
    salary: "$60,000 - $160,000",
    location: "Office/Remote",
    growth: "10% growth",
    skills: [
      "Market Analysis",
      "Strategic Thinking",
      "Financial Planning",
      "Data Analysis",
    ],
    color: "bg-gradient-hero",
  },
  security: {
    title: "Cybersecurity Specialist",
    titleCourseLink: "/courses/c",
    secondaryTitle: "Network Engineer",
    secondaryCourseLink: "/courses/n",
    icon: Shield,
    description:
      "Protect organizations from cyber threats and ensure data security compliance.",
    salary: "$75,000 - $170,000",
    location: "Office/Remote",
    growth: "35% growth",
    skills: [
      "Security Analysis",
      "Risk Assessment",
      "Incident Response",
      "Compliance",
    ],
    color: "bg-gradient-primary",
  },
};

export const ResultsCard: React.FC<ResultsCardProps> = ({
  answers,
  questions,
  onRestart,
}) => {
  // Calculate scores for each category
  const scores = { technical: 0, leadership: 0, business: 0, security: 0 };

  Object.entries(answers).forEach(([questionId, answer]) => {
    const question = questions.find((q) => q.id === parseInt(questionId));
    const selectedOption = question?.options.find(
      (opt) => opt.value === answer
    );
    if (selectedOption) {
      scores[selectedOption.category]++;
    }
  });

  // Find the top category
  const sortedCategories = Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 1);

  const topJob = sortedCategories.map(([category]) => ({
    category: category as keyof typeof careerPaths,
    ...careerPaths[category as keyof typeof careerPaths],
    score: scores[category as keyof typeof careerPaths],
  }))[0];

  // Function to generate course links based on job titles
  const getCourseLink = (title: string) => {
    const titleMap: Record<string, string> = {
      "Software Developer": "/suggest/s",
      "Data Scientist": "/suggest/d",
      "Cybersecurity Specialist": "/suggest/c",
      "Marketing Manager": "/suggest/m",
      "Business Analyst": "/suggest/b",
      "HR Manager": "/suggest/h",
      "Finance Analyst": "/suggest/f",
      "Network Engineer": "/suggest/n",
      Entrepreneur: "/suggest/e",
      "Tech Consultant": "/suggest/t",
      "Project Manager": "/suggest/p",
    };
    return titleMap[title] || "/suggest";
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Your Best Job Match
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            Based on your responses, here is your best career opportunity.
          </p>
        </div>

        {/* Job Card */}
        <div className="flex justify-center mb-8">
          {topJob &&
            (() => {
              const IconComponent = topJob.icon;
              const careerPath = careerPaths[topJob.category];
              return (
                <Card className="p-6 bg-white border-0 shadow-glow hover:shadow-xl transition-all duration-300 max-w-2xl w-full">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="secondary" className="text-sm">
                      Best Match
                    </Badge>
                    <span className="text-sm font-semibold text-primary">
                      {Math.round((topJob.score / questions.length) * 100)}%
                      match
                    </span>
                  </div>

                  {/* Job Title & Icon */}
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className={`w-14 h-14 rounded-full ${topJob.color} flex items-center justify-center shadow-glow`}
                    >
                      <IconComponent className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <a className="" href={getCourseLink(topJob.title)}>
                        <h3 className="text-xl hover:bg-primary/10 rounded-md p-2 font-bold text-foreground">
                          {topJob.title}
                        </h3>
                      </a>
                      {topJob.secondaryTitle &&
                        topJob.secondaryTitle !== "" && (
                          <a
                            className=""
                            href={getCourseLink(topJob.secondaryTitle)}
                          >
                            <h3 className="text-xl hover:bg-primary/10 rounded-md p-2 font-bold text-foreground">
                              {topJob.secondaryTitle}
                            </h3>
                          </a>
                        )}

                      {"tertiaryTitle" in careerPath &&
                        careerPath.tertiaryTitle &&
                        careerPath.tertiaryTitle !== "" && (
                          <a
                            className=""
                            href={getCourseLink(careerPath.tertiaryTitle)}
                          >
                            <h3 className="text-xl hover:bg-primary/10 rounded-md p-2 font-bold text-foreground">
                              {careerPath.tertiaryTitle}
                            </h3>
                          </a>
                        )}

                      <p className="text-sm text-muted-foreground">
                        {topJob.description}
                      </p>
                    </div>
                  </div>

                  {/* Job Details */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium text-foreground">
                        {topJob.salary}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="text-sm text-muted-foreground">
                        {topJob.location}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-primary" />
                      <span className="text-sm text-muted-foreground">
                        {topJob.growth}
                      </span>
                    </div>
                  </div>

                  {/* Skills */}
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-2">
                      Key Skills
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {topJob.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="text-xs"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              );
            })()}
        </div>

        <div className="text-center">
          <Button
            onClick={onRestart}
            className="bg-white text-primary shadow-button hover:shadow-glow transition-all duration-300"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Take Quiz Again
          </Button>
        </div>
      </div>
    </div>
  );
};
