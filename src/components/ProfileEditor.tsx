import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { supabase } from "@/integrations/supabase/client";
import {
  Camera,
  User,
  Phone,
  Mail,
  FileText,
  Upload,
  Check,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "./Navigation";

interface Profile {
  display_name?: string;
  phone?: string;
  bio?: string;
  avatar_url?: string;
}

const ProfileEditor = () => {
  const { user, updateProfile, uploadAvatar } = useAuth();
  const [profile, setProfile] = useState<Profile>({});
  const [isLoading, setIsLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("user_id", user.id)
      .single();

    if (data) {
      setProfile(data);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    await updateProfile({
      display_name: profile.display_name,
      phone: profile.phone,
      bio: profile.bio,
    });

    setIsLoading(false);
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      return;
    }

    setUploading(true);
    const result = await uploadAvatar(file);

    if (!result.error && result.url) {
      setProfile((prev) => ({ ...prev, avatar_url: result.url }));
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 2000);
    }

    setUploading(false);
  };

  const getInitials = (name?: string) => {
    if (!name) return user?.email?.charAt(0).toUpperCase() || "?";
    return name
      .split(" ")
      .map((n) => n.charAt(0))
      .join("")
      .toUpperCase();
  };

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 py-8">
        <div className="max-w-2xl mx-auto px-4">
          {/* Back Button */}
          <div className="mb-6">
            <Link to="/">
              <Button variant="ghost" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </Button>
            </Link>
          </div>

          <Card className="border-0 overflow-hidden shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center pb-6">
              <div className="flex flex-col items-center space-y-4">
                {/* Avatar Section */}
                <div className="relative group">
                  <div className="relative">
                    <Avatar className="w-24 h-24 ring-4 ring-primary/20 transition-all duration-300 group-hover:ring-primary/40">
                      <AvatarImage
                        src={profile.avatar_url}
                        className="object-cover"
                      />
                      <AvatarFallback className="text-lg font-semibold bg-primary/10 text-primary">
                        {getInitials(profile.display_name)}
                      </AvatarFallback>
                    </Avatar>
                   
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>

              
              </div>
            </CardHeader>

            <CardContent className="p-8 pt-0">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Form Fields */}
                <div className="grid gap-6">
                  <div className="space-y-2">
                    <Label
                      htmlFor="display-name"
                      className="text-sm font-medium"
                    >
                      Display Name
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        id="display-name"
                        type="text"
                        placeholder="Enter your display name"
                        value={profile.display_name || ""}
                        onChange={(e) =>
                          setProfile((prev) => ({
                            ...prev,
                            display_name: e.target.value,
                          }))
                        }
                        className="pl-10 h-12 bg-background/50 border-muted/50 focus:border-primary/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium">
                      Email Address
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        id="email"
                        type="email"
                        value={user?.email || ""}
                        disabled
                        className="pl-10 h-12 bg-muted/30 border-muted/50 cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-medium">
                      Phone Number
                    </Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={profile.phone || ""}
                        onChange={(e) =>
                          setProfile((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        className="pl-10 h-12 bg-background/50 border-muted/50 focus:border-primary/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio" className="text-sm font-medium">
                      Bio
                    </Label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-3 text-muted-foreground w-4 h-4" />
                      <Textarea
                        id="bio"
                        placeholder="Tell us about yourself..."
                        value={profile.bio || ""}
                        onChange={(e) =>
                          setProfile((prev) => ({
                            ...prev,
                            bio: e.target.value,
                          }))
                        }
                        rows={4}
                        className="pl-10 bg-background/50 border-muted/50 focus:border-primary/50 resize-none"
                      />
                    </div>
                  </div>
                </div>

              
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
};

export default ProfileEditor;
