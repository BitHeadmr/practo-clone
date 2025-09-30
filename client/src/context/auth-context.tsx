"use client";
import axiosInstance from "./axiosInstance.js";
import { createContext, useContext, useEffect, useState } from "react";

interface AuthContextType {
  user: any;
  login: (email: string, password: string) => Promise<any>;
  Signup: (userdata: any) => Promise<any>;
  loading: boolean;
  logout: () => void;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: any) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storeduser = localStorage.getItem("practo_user");
    if (storeduser) {
      try {
        setUser(JSON.parse(storeduser));
      } catch (error) {
        localStorage.removeItem("practo_user");
      }
    }
    setLoading(false);
  }, []);
  useEffect(() => {
    if (user) {
      localStorage.setItem("practo_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("practo_user");
    }
  }, [user]);
  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const res = await axiosInstance.post("/auth/login", { email, password });
    //   console.log(res.data.user);
      setUser(res.data.user)
      return res.data.user;
    } catch (error) {
      console.log(error);
      return null
    } finally {
      setLoading(false);
    }
  };
  const Signup = async (userdata: any) => {
    setLoading(true);
    try {
      const res = await axiosInstance.post("/auth/register", userdata);
      setUser(res.data.user)
      return res.data.user;
    } catch (error) {
      console.log(error);
      return null
    } finally {
      setLoading(false);
    }
  };
  const logout = () => {
    setUser(null);
    localStorage.removeItem("practo_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, Signup, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useauth must be used within an authprovider");
  }
  return context;
}
