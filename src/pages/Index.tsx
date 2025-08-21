import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, BarChart3, Briefcase, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const features = [
    {
      icon: Code,
      title: "Career Exploration",
      description: "Discover 12+ detailed career paths with comprehensive information about skills, education, and growth prospects.",
      link: "/careers",
      color: "tech"
    },
    {
      icon: BarChart3,
      title: "Skill Development",
      description: "Access 200+ courses designed by industry experts to enhance your skills and advance your career.",
      link: "/courses",
      color: "business"
    },
    {
      icon: Briefcase,
      title: "Job Opportunities",
      description: "Find internships and full-time positions at top companies that match your career goals.",
      link: "/internships",
      color: "creative"
    },
    {
      icon: GraduationCap,
      title: "Personalized Guidance",
      description: "Get tailored recommendations based on your interests, skills, and career aspirations.",
      link: "/careers",
      color: "finance"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Career Canvas?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We provide comprehensive career guidance to help you make informed
              decisions about your future.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="group hover:shadow-lg transition-all duration-300 hover:scale-105 gradient-card border-l-4"
                  style={{
                    borderLeftColor: `hsl(var(--career-${feature.color}))`,
                  }}
                >
                  <CardHeader>
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center text-white mb-4"
                      style={{
                        backgroundColor: `hsl(var(--career-${feature.color}))`,
                      }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {feature.description}
                    </p>
                    <Link to={feature.link}>
                      <Button
                        variant="ghost"
                        className="group/btn p-0 h-auto font-semibold"
                      >
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 gradient-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Career Journey?
          </h2>
          <p className="text-xl mb-8 text-white/90 leading-relaxed">
            Join thousands of professionals who have found their dream careers
            with our guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/careers">
              <Button variant="glass" size="lg" className="group">
                Explore Careers
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/career-questionnaire">
              <Button
                variant="outline"
                size="lg"
                className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-primary"
              >
                Get Recommended Career
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
