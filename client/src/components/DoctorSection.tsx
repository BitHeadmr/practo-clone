"use client"
import { Doctor } from "@/lib/mock-data";
import React from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Clock } from "lucide-react";
import Link from "next/link";
const DoctorSection = () => {
  const doctors = Doctor.slice(0, 3);
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-balance">
            Top-rated doctors in Bangalore
          </h2>
          <p className="text-muted-foreground">
            Book appointments with verified, experienced doctors
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {doctors.map((doctor:any) => (
            <Card
              key={doctor.userId}
              className="p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start space-x-4 mb-4">
                <img
                  src={`/doctor-.jpg`}
                  alt={`${doctor.user.firstName} ${doctor.user.lastName}`}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">
                    {doctor.user.firstName} {doctor.user.lastName}
                  </h3>
                  <p className="text-primary font-medium">
                    {doctor.specialties.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {doctor.experienceYears} years experience
                  </p>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{doctor.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({doctor.reviewCount} reviews)
                  </span>
                </div>

                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>Bangalore</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-green-600">
                      Available Today
                    </span>
                  </div>
                  <Badge variant="secondary">₹{doctor.consultationFee}</Badge>
                </div>
              </div>

              <Link href={`/doctor/${doctor.id}`}>
                <Button className="w-full">Book Appointment</Button>
              </Link>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/search">
            <Button variant="outline" size="lg">
              View All Doctors
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DoctorSection;
