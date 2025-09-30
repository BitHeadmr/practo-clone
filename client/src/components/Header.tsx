"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { LogOut, MapPin, Menu, Search, User } from "lucide-react";
import { Input } from "./ui/input";
import { useAuth } from "@/context/auth-context";

const Header = () => {
  const { user,logout } = useAuth();
  // const user = {
  //   id: "3",
  //   email: "dr.smith@example.com",
  //   firstName: "Dr. Sarah",
  //   lastName: "Smith",
  //   role: "doctor",
  // };
  // const user: any = null;
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();
  const handleLogout = () => {
    logout()
    router.push("/");
  };
  const handleProfile = () => {
    if (user?.role === "patient") {
      router.push("/profile");
    } else {
      router.push("/docprofile");
    }
  };
  const handleLogin = () => {
    router.push("/login");
  };
  const handleSignup = () => {
    router.push("/signup");
  };
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
    }
  };
  return (
    <header className="bg-white border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => router.push("/")}
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">
                P
              </span>
            </div>
            <span className="text-xl font-bold text-foreground">Practa</span>
          </div>
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="/doctor"
              className="text-foreground hover:text-primary transition-colors"
            >
              Find Doctors
            </a>
            <a
              href="#services"
              className="text-foreground hover:text-primary transition-colors"
            >
              Video Consult
            </a>
            <a
              href="#services"
              className="text-foreground hover:text-primary transition-colors"
            >
              Surgeries
            </a>
          </nav>
          {/* Right side */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="hidden md:flex">
              For Corporates
            </Button>
            <Button variant="ghost" size="sm" className="hidden md:flex">
              For Providers
            </Button>
            <Button variant="ghost" size="sm" className="hidden md:flex">
              Security & Help
            </Button>

            {user ? (
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" onClick={handleProfile}>
                  <User className="w-4 h-4 mr-2" />
                  {user?.first_name} ({user?.role})
                </Button>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" onClick={handleLogin}>
                  Login
                </Button>
                <Button variant="outline" size="sm" onClick={handleSignup}>
                  <User className="w-4 h-4 mr-2" />
                  Sign Up
                </Button>
              </div>
            )}
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="w-4 h-4" />
            </Button>
          </div>
        </div>
        {/* Search Bar  */}
        <div className="pb-4">
          <form
            onSubmit={handleSearch}
            className="flex items-center space-x-4 max-w-4xl mx-auto"
          >
            <div className="flex items-center space-x-2 bg-muted rounded-lg px-3 py-2 min-w-[200px]">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-foreground">Bangalore</span>
            </div>
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search doctors, clinics, hospitals, etc."
                className="pl-10 h-12 text-base"
                value={searchTerm}
                onChange={(e: any) => setSearchTerm(e.target.value)}
              />
            </div>
          </form>
        </div>
      </div>
    </header>
  );
};

export default Header;
