import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getCareerById } from "@/data/careers";
import { 
  BarChart3, Users, GraduationCap, MapPin, TrendingUpIcon, 
  DollarSign, ArrowLeft, Briefcase
} from "lucide-react";
import { Link } from "react-router-dom";

const DataScientist = () => {
  const career = getCareerById('data-scientist');
  
  if (!career) {
    return <div>Career not found</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link to="/careers">
          <Button variant="outline" className="mb-6 flex items-center space-x-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Careers</span>
          </Button>
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="p-4 rounded-lg bg-gradient-to-r from-career-tech to-career-tech/80 text-white">
              <BarChart3 className="w-12 h-12" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {career.title}
              </h1>
              <Badge variant="outline" className="text-lg px-4 py-1 capitalize">
                {career.category}
              </Badge>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="gradient-card">
            <CardContent className="p-6 text-center">
              <TrendingUpIcon className="w-8 h-8 mx-auto mb-2 text-green-600" />
              <div className="text-2xl font-bold text-green-600">{career.jobGrowth}</div>
              <div className="text-muted-foreground">Job Growth Rate</div>
            </CardContent>
          </Card>
          <Card className="gradient-card">
            <CardContent className="p-6 text-center">
              <DollarSign className="w-8 h-8 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">{career.averageSalary}</div>
              <div className="text-muted-foreground">Average Salary</div>
            </CardContent>
          </Card>
        </div>

        {/* Job Description */}
        <Card className="mb-8 gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Briefcase className="w-6 h-6" />
              <span>Job Description</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {career.description}
            </p>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Technical Skills */}
          <Card className="gradient-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="w-5 h-5" />
                <span>Technical Skills</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {career.keySkills.technical.map((skill, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{skill}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Soft Skills */}
          <Card className="gradient-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Soft Skills</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {career.keySkills.soft.map((skill, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <span className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{skill}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Education */}
        <Card className="my-8 gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <GraduationCap className="w-6 h-6" />
              <span>Educational Background</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {career.education}
            </p>
          </CardContent>
        </Card>

        {/* Top Companies */}
        <Card className="gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="w-6 h-6" />
              <span>Top Companies Hiring</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {career.topCompanies.map((company, index) => (
                <Badge key={index} variant="secondary" className="text-sm px-3 py-1">
                  {company}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DataScientist;