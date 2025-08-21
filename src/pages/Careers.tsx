import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { careers, getCareersByCategory } from "@/data/careers";
import { useNavigate } from "react-router-dom";
import { 
  Code, BarChart3, Shield, Network, Users, Rocket, 
  Megaphone, DollarSign, FolderKanban, TrendingUp, Settings,
  Briefcase, TrendingUpIcon, GraduationCap, MapPin
} from "lucide-react";
import Navigation from "@/components/Navigation";

const iconMap = {
  Code, BarChart3, Shield, Network, Users, Rocket,
  Megaphone, DollarSign, FolderKanban, TrendingUp, Settings
};

const Careers = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCareer, setSelectedCareer] = useState<string | null>(null);
  const navigate = useNavigate();

  const categories = [
    { id: 'tech', name: 'Technology', color: 'career-tech', icon: Code },
    { id: 'business', name: 'Business', color: 'career-business', icon: Briefcase },
    { id: 'creative', name: 'Creative', color: 'career-creative', icon: TrendingUpIcon },
    { id: 'finance', name: 'Finance', color: 'career-finance', icon: DollarSign },
  ];

  const displayedCareers = selectedCategory 
    ? getCareersByCategory(selectedCategory)
    : careers;

  const selectedCareerData = selectedCareer 
    ? careers.find(c => c.id === selectedCareer)
    : null;

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Explore Career Paths
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover detailed information about various career opportunities,
              required skills, and growth prospects.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              onClick={() => setSelectedCategory(null)}
              className="flex items-center space-x-2"
            >
              <Briefcase className="w-4 h-4" />
              <span>All Careers</span>
            </Button>
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={
                    selectedCategory === category.id ? "default" : "outline"
                  }
                  onClick={() => setSelectedCategory(category.id)}
                  className="flex items-center space-x-2"
                >
                  <Icon className="w-4 h-4" />
                  <span>{category.name}</span>
                </Button>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Career List */}
            <div className="lg:col-span-2">
              <div className="grid md:grid-cols-2 gap-6">
                {displayedCareers.map((career) => {
                  const IconComponent =
                    iconMap[career.icon as keyof typeof iconMap];
                  const categoryInfo = categories.find(
                    (c) => c.id === career.category
                  );

                  return (
                    <Card
                      key={career.id}
                      className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 gradient-card border-l-4 ${
                        selectedCareer === career.id
                          ? "ring-2 ring-primary"
                          : ""
                      }`}
                      style={{
                        borderLeftColor: `hsl(var(--${categoryInfo?.color}))`,
                      }}
                      onClick={() => {
                        if (career.id === "software-developer") {
                          navigate("/careers/software-developer");
                        } else if (career.id === "data-scientist") {
                          navigate("/careers/data-scientist");
                        } else {
                          setSelectedCareer(career.id);
                        }
                      }}
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-3">
                            <div
                              className="p-3 rounded-lg text-white"
                              style={{
                                backgroundColor: `hsl(var(--${categoryInfo?.color}))`,
                              }}
                            >
                              <IconComponent className="w-6 h-6" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">
                                {career.title}
                              </CardTitle>
                              <Badge
                                variant="outline"
                                className="mt-1 capitalize"
                              >
                                {career.category}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                          {career.description}
                        </p>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center space-x-1 text-green-600">
                            <TrendingUpIcon className="w-4 h-4" />
                            <span>{career.jobGrowth} growth</span>
                          </div>
                          <div className="flex items-center space-x-1 text-muted-foreground">
                            <DollarSign className="w-4 h-4" />
                            <span className="text-xs">
                              {career.averageSalary}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Career Details Sidebar */}
            <div className="lg:col-span-1">
              {selectedCareerData ? (
                <Card className="sticky top-24">
                  <CardHeader>
                    <div className="flex items-center space-x-3 mb-4">
                      {(() => {
                        const IconComponent =
                          iconMap[
                            selectedCareerData.icon as keyof typeof iconMap
                          ];
                        const categoryInfo = categories.find(
                          (c) => c.id === selectedCareerData.category
                        );
                        return (
                          <div
                            className="p-3 rounded-lg text-white"
                            style={{
                              backgroundColor: `hsl(var(--${categoryInfo?.color}))`,
                            }}
                          >
                            <IconComponent className="w-8 h-8" />
                          </div>
                        );
                      })()}
                      <div>
                        <CardTitle className="text-2xl">
                          {selectedCareerData.title}
                        </CardTitle>
                        <Badge variant="outline" className="mt-1 capitalize">
                          {selectedCareerData.category}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-muted/50 rounded-lg">
                        <div className="font-semibold text-green-600">
                          {selectedCareerData.jobGrowth}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Job Growth
                        </div>
                      </div>
                      <div className="text-center p-3 bg-muted/50 rounded-lg">
                        <div className="font-semibold">
                          {selectedCareerData.averageSalary}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Salary Range
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <h4 className="font-semibold mb-2">Job Description</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {selectedCareerData.description}
                      </p>
                    </div>

                    {/* Technical Skills */}
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center space-x-2">
                        <Code className="w-4 h-4" />
                        <span>Technical Skills</span>
                      </h4>
                      <ul className="space-y-1">
                        {selectedCareerData.keySkills.technical.map(
                          (skill, index) => (
                            <li
                              key={index}
                              className="text-sm text-muted-foreground flex items-start space-x-2"
                            >
                              <span className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                              <span>{skill}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>

                    {/* Soft Skills */}
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center space-x-2">
                        <Users className="w-4 h-4" />
                        <span>Soft Skills</span>
                      </h4>
                      <ul className="space-y-1">
                        {selectedCareerData.keySkills.soft.map(
                          (skill, index) => (
                            <li
                              key={index}
                              className="text-sm text-muted-foreground flex items-start space-x-2"
                            >
                              <span className="w-1 h-1 bg-secondary rounded-full mt-2 flex-shrink-0" />
                              <span>{skill}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>

                    {/* Education */}
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center space-x-2">
                        <GraduationCap className="w-4 h-4" />
                        <span>Educational Background</span>
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {selectedCareerData.education}
                      </p>
                    </div>

                    {/* Top Companies */}
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>Top Companies</span>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedCareerData.topCompanies.map(
                          (company, index) => (
                            <Badge
                              key={index}
                              variant="secondary"
                              className="text-xs"
                            >
                              {company}
                            </Badge>
                          )
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="sticky top-24">
                  <CardContent className="flex items-center justify-center h-64">
                    <div className="text-center">
                      <Briefcase className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-muted-foreground">
                        Select a career to view detailed information
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Careers;