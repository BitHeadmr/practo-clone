"use client";
import DoctorCard from "@/components/DoctorCard";
import FullScreenLoader from "@/components/FullScreenLoader";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import axiosInstance from "@/context/axiosInstance";
import { Doctor } from "@/lib/mock-data";
import { Filter } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";

const page = () => {
  const user = {
    id: "3",
    email: "dr.smith@example.com",
    firstName: "Dr. Sarah",
    lastName: "Smith",
    role: "doctor",
  };
  const [doctor, setDoctor] = useState<any[]>(Doctor);
  const [loading, setloading] = useState(true);
  const [searchTerm, setSearchterm] = useState("");
  const [selected, setSelected] = useState("all");
  const specialities = useMemo(() => {
    const all = doctor.flatMap((doc) =>
      doc.specialities?.map((s: any) => (typeof s === "string" ? s : s))
    );
    return Array.from(new Set(all));
  }, [doctor]);
  const filteredDoc = useMemo(() => {
    return doctor.filter((doc) => {
      const name = `${doc.name} ${doc.lastName}`.toLowerCase();
      const specialiteslist = doc.specialities
        ?.map((s: any) => (typeof s === "string" ? s : s))
        .join(" ")
        .toLowerCase();
      const matchesSearch =
        name.includes(searchTerm.toLowerCase()) ||
        specialiteslist.includes(searchTerm.toLowerCase());
      const matchspeciality =
        selected === "all" ||
        doc.specialities.some((s: any) =>
          (typeof s === "string" ? s : s)
            .toLowerCase()
            .includes(selected.toLowerCase())
        );
      return matchesSearch && matchspeciality;
    });
  }, [doctor, searchTerm, selected]);
  useEffect(() => {
    const fetchprofile = async () => {
      try {
        const res = await axiosInstance.get(`/doctor/getall`);
        setDoctor(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setloading(false);
      }
    };
    fetchprofile();
  }, []);
  if (loading) {
    return <FullScreenLoader />;
  }
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Find Doctors</h1>
              <p className="text-gray-600 mt-1">
                {filteredDoc.length} doctors available
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search + Filter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <Input
            placeholder="Search by name or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchterm(e.target.value)}
          />
        </div>

        <div className="w-full md:w-64">
          <Select
            value={selected}
            onValueChange={(value) => setSelected(value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Filter by specialty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Specialties</SelectItem>
              {specialities.map((spec) => (
                <SelectItem key={spec} value={spec}>
                  {spec}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <div className="flex-1">
            {filteredDoc.length > 0 ? (
              <div className="space-y-6">
                {" "}
                {filteredDoc.map((doc) => (
                  <DoctorCard key={doc.id} doctor={doc} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No doctors found
                </h3>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
