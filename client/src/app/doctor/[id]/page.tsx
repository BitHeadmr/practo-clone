"use client";
import FullScreenLoader from "@/components/FullScreenLoader";
import { useAuth } from "@/context/auth-context";
import axiosInstance from "@/context/axiosInstance";
import { Doctor, mockReviews } from "@/lib/mock-data";
import {
  Calendar,
  ChevronLeft,
  Clock,
  IndianRupee,
  Mail,
  MapPin,
  Phone,
  Star,
} from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Page() {
  const params = useParams();
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedtime, setSelectedtime] = useState("");
  const [loading, setLoading] = useState(true);
  const [doctor, setDoctor] = useState<any>(null);
  const router = useRouter();
  useEffect(() => {
    if (!params.id) return;
    const fetchprofile = async () => {
      try {
        const res = await axiosInstance.get(`/auth/${params.id}`);
        setDoctor(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchprofile();
  }, [params.id]);
  if (loading) return <FullScreenLoader />;
  // const doctor = Doctor.find((d) => d.userId === params.id);
  if (!doctor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Doctor not found
          </h2>
          <Link href="/doctors" className="text-teal-600 hover:text-teal-700">
            ← Back to doctors
          </Link>
        </div>
      </div>
    );
  }
  const timeSlots = [
    "09:00 AM",
    "09:30 AM",
    "10:00 AM",
    "10:30 AM",
    "02:00 PM",
    "02:30 PM",
    "03:00 PM",
    "03:30 PM",
    "04:00 PM",
    "04:30 PM",
  ];
  const doctorReviews = mockReviews.filter((r) => r.doctorId === "doc1");
  const availabledates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date.toISOString().split("T")[0];
  });
  const handleBooking = async () => {
    if (!user) {
      toast.error("Please login to book");
      return router.push("/login");
    }
    if (user?.role !== "patient") {
      toast.info("Only Patient can book the Appointment");
      return;
    }
    try {
      const res = await axiosInstance.post("/appointment", {
        patient_id: user.id,
        doctor_id: doctor.id,
        clinic_id: doctor.doctor.clinic_id,
        appointment_date: selectedDate,
      });
      if (res.data) {
        toast.success("Booked Appointment Successfull");
        router.push("/profile");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  };
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/doctor"
            className="inline-flex items-center text-gray-600 hover:text-teal-600 transition-colors"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to doctors
          </Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-start space-x-6">
                <div className="w-24 h-24 bg-gradient-to-br from-teal-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                  {doctor.first_name.charAt(0)}
                  {doctor.last_name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    Dr. {doctor.first_name} {doctor.last_name}
                  </h1>
                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <span className="text-lg text-teal-600 font-medium">
                      {doctor.specialties.map((s: any) => s.name).join(", ")}
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      {doctor.doctor.experience_years} years experience
                    </div>
                    {doctor.doctor.name && (
                      <div className="flex items-center text-gray-600">
                        <MapPin className="w-4 h-4 mr-2" />
                        {doctor.doctor.city}, {doctor.doctor.state}
                      </div>
                    )}
                    {doctor.phone && (
                      <div className="flex items-center text-gray-600">
                        <Phone className="w-4 h-4 mr-2" />
                        {doctor.phone}
                      </div>
                    )}
                    <div className="flex items-center text-gray-600">
                      <Mail className="w-4 h-4 mr-2" />
                      {doctor.email}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {doctor.about && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  About
                </h2>
                <p className="text-gray-600 leading-relaxed">{doctor.about}</p>
              </div>
            )}
            {doctor.doctor.name && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Clinic Information
                </h2>
                <div className="space-y-3">
                  <h3 className="font-medium text-gray-900">
                    {doctor.doctor.name}
                  </h3>
                  {doctor.doctor.description && (
                    <p className="text-gray-600">{doctor.doctor.description}</p>
                  )}
                  <div className="text-sm text-gray-600">
                    {doctor.doctor.address_line1 && (
                      <p>{doctor.doctor.address_line1}</p>
                    )}
                    <p>
                      {doctor.doctor.city}, {doctor.doctor.state}{" "}
                      {doctor.doctor.pincode}
                    </p>
                    {doctor.doctor.phone && (
                      <p className="mt-2">Phone: {doctor.doctor.phone}</p>
                    )}
                  </div>
                </div>
              </div>
            )}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Patient Reviews ({doctorReviews.length})
              </h2>

              {doctorReviews.length > 0 ? (
                <div className="space-y-4">
                  {doctorReviews.map((review) => (
                    <div
                      key={review.id}
                      className="border-b border-gray-100 pb-4 last:border-0"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm font-medium">
                            {review.patient.firstName.charAt(0)}
                          </div>
                          <span className="ml-2 font-medium text-gray-900">
                            {review.patient.firstName} {review.patient.lastName}
                          </span>
                        </div>
                        <div className="flex items-center">
                          {Array.from({ length: review.rating }, (_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 text-yellow-400 fill-current"
                            />
                          ))}
                        </div>
                      </div>
                      {review.comment && (
                        <p className="text-gray-600 text-sm">
                          {review.comment}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No reviews yet.</p>
              )}
            </div>
          </div>
          <div className="space-y-6">
            {/* Consultation Fee */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Consultation Fee
                </h3>
                <div className="flex items-center text-2xl font-bold text-teal-600">
                  <IndianRupee className="w-6 h-6" />
                  {doctor.doctor.consultation_fee_cents}
                </div>
              </div>
            </div>

            {/* Book Appointment */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Book Appointment
              </h3>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Date
                </label>
                <select
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Choose date</option>
                  {availabledates.map((date) => (
                    <option key={date} value={date}>
                      {new Date(date).toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "short",
                        day: "numeric",
                      })}
                    </option>
                  ))}
                </select>
              </div>
              {selectedDate && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Available Times
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedtime(time)}
                        className={`px-3 py-2 text-sm border rounded-lg transition-colors ${
                          selectedtime === time
                            ? "bg-teal-600 text-white border-teal-600"
                            : "border-gray-200 hover:border-teal-300 hover:bg-teal-50"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <button
                onClick={() => handleBooking()}
                disabled={!selectedDate || !selectedtime}
                className="w-full px-4 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
              >
                Book Appointment
              </button>

              <p className="text-xs text-gray-500 mt-2 text-center">
                You can reschedule or cancel anytime
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
