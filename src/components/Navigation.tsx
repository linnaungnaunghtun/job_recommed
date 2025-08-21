import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import {
  Users,
  BookOpen,
  Briefcase,
  GraduationCap,
  Menu,
  User,
  LogOut,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import logo from "../assets/logo.jpeg";

const Navigation = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, signOut } = useAuth();

  const navItems = [
    { path: "/", label: "Home", icon: Users },
    { path: "/careers", label: "Explore Careers", icon: Briefcase },
    { path: "/courses", label: "Courses", icon: BookOpen },
    { path: "/internships", label: "Internships & Jobs", icon: GraduationCap },
  ];

  const specialItems = [
    {
      path: "/career-questionnaire",
      label: "Career Quest",
      icon: GraduationCap,
    },
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center shadow-sm hover:shadow-md transition-shadow duration-300">
              <img
                src={logo}
                alt="Road To Career"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Road To Career
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant={
                      location.pathname === item.path ? "secondary" : "ghost"
                    }
                    className="flex items-center space-x-2"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Button>
                </Link>
              );
            })}

            {/* Special Career Quest Button */}
            <div className="mx-4">
              <Link to="/career-questionnaire">
                <Button
                  className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white font-bold px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 border-0 group"
                  style={{
                    backgroundSize: "200% 200%",
                    animation:
                      "gradient-shift 3s ease infinite, glow 2s ease-in-out infinite alternate",
                  }}
                >
                  {/* Shining effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                  {/* Sparkle effects */}
                  <div className="absolute top-0 left-1/4 w-1 h-1 bg-yellow-300 rounded-full animate-ping"></div>
                  <div
                    className="absolute top-1/4 right-1/4 w-1 h-1 bg-blue-300 rounded-full animate-ping"
                    style={{ animationDelay: "0.5s" }}
                  ></div>
                  <div
                    className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-pink-300 rounded-full animate-ping"
                    style={{ animationDelay: "1s" }}
                  ></div>

                  <GraduationCap className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                  <span className="relative z-10">Career Quest</span>
                </Button>
              </Link>
            </div>

            {/* Auth/Profile Button */}
            {user ? (
              <div className="flex items-center space-x-2 ml-2">
                <Link to="/profile">
                  <Button
                    variant="outline"
                    className="flex items-center space-x-2"
                  >
                    <User className="w-4 h-4" />
                    <span>Profile</span>
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={signOut}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <Link to="/auth">
                <Button variant="outline" className="ml-2">
                  Sign In
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Button
                      variant={
                        location.pathname === item.path ? "secondary" : "ghost"
                      }
                      className="w-full justify-start flex items-center space-x-2"
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </Button>
                  </Link>
                );
              })}

              {/* Mobile Career Quest Button */}
              <Link
                to="/career-questionnaire"
                onClick={() => setIsMenuOpen(false)}
              >
                <Button
                  className="w-full relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white font-bold py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-0 group"
                  style={{
                    backgroundSize: "200% 200%",
                    animation:
                      "gradient-shift 3s ease infinite, glow 2s ease-in-out infinite alternate",
                  }}
                >
                  {/* Shining effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                  {/* Sparkle effects */}
                  <div className="absolute top-2 left-1/4 w-1 h-1 bg-yellow-300 rounded-full animate-ping"></div>
                  <div
                    className="absolute top-1/2 right-1/4 w-1 h-1 bg-blue-300 rounded-full animate-ping"
                    style={{ animationDelay: "0.5s" }}
                  ></div>
                  <div
                    className="absolute bottom-2 left-1/3 w-1 h-1 bg-pink-300 rounded-full animate-ping"
                    style={{ animationDelay: "1s" }}
                  ></div>

                  <GraduationCap className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                  <span className="relative z-10">🎯 Career Quest</span>
                </Button>
              </Link>

              {/* Mobile Auth/Profile Button */}
              {user ? (
                <>
                  <Link to="/profile" onClick={() => setIsMenuOpen(false)}>
                    <Button
                      variant="outline"
                      className="w-full flex items-center justify-center space-x-2"
                    >
                      <User className="w-4 h-4" />
                      <span>Profile</span>
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    className="w-full flex items-center justify-center space-x-2 text-muted-foreground hover:text-foreground"
                    onClick={() => {
                      signOut();
                      setIsMenuOpen(false);
                    }}
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </Button>
                </>
              ) : (
                <Link to="/auth" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="outline" className="w-full">
                    Sign In
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
