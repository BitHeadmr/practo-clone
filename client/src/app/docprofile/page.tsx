"use client";
import FullScreenLoader from "@/components/FullScreenLoader";
import { useAuth } from "@/context/auth-context";
import axiosInstance from "@/context/axiosInstance";
import { Doctor, mockAppointments, mockReviews } from "@/lib/mock-data";
import {
  Award,
  Calendar,
  ChevronLeft,
  Clock,
  GraduationCap,
  IndianRupee,
  Mail,
  MapPin,
  Phone,
  Star,
  Stethoscope,
  Users,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const page = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [doctor, setDoctor] = useState<any>(null);

  // const user = {
  //   id: "doc1",
  //   email: "dr.smith@example.com",
  //   firstName: "Dr. Sarah",
  //   lastName: "Smith",
  //   role: "doctor",
  // };
  const [selectedDate, setSelecteddate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [activeTab, setActiveTab] = useState<
    "overview" | "reviews" | "schedule"
  >("overview");
  useEffect(() => {
    if (!user?.id) return;
    const fetchprofile = async () => {
      try {
        const res = await axiosInstance.get(`/auth/${user.id}`);
        setDoctor(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchprofile();
  }, [user]);
  if (loading) return <FullScreenLoader />;
  // const doctor = Doctor.find((d) => d.userId === user.id);
  if (!doctor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Doctor not found
          </h2>
          <Link href="/doctor" className="text-teal-600 hover:text-teal-700">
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
  const weeklySchedule = [
    { day: "Monday", slots: ["09:00 AM - 12:00 PM", "02:00 PM - 06:00 PM"] },
    { day: "Tuesday", slots: ["09:00 AM - 12:00 PM", "02:00 PM - 06:00 PM"] },
    { day: "Wednesday", slots: ["09:00 AM - 12:00 PM"] },
    { day: "Thursday", slots: ["09:00 AM - 12:00 PM", "02:00 PM - 06:00 PM"] },
    { day: "Friday", slots: ["09:00 AM - 12:00 PM", "02:00 PM - 06:00 PM"] },
    { day: "Saturday", slots: ["09:00 AM - 01:00 PM"] },
    { day: "Sunday", slots: [] },
  ];
  const availableDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date.toISOString().split("T")[0];
  });
  const doctorReviews = mockReviews.filter((r) => r.doctorId === 'doc1');
  const doctorAppointments = mockAppointments.filter(
    (r) => r.doctorId === doctor.userId
  );
  const renderOverview = () => (
    <div className="space-y-6">
      {/* About Section */}
      {doctor.about && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <Users className="w-5 h-5 mr-2 text-teal-600" />
            About Dr. {doctor.first_name} {doctor.last_name}
          </h2>
          <p className="text-gray-600 leading-relaxed">{doctor.about}</p>
        </div>
      )}

      {/* Professional Details */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <GraduationCap className="w-5 h-5 mr-2 text-teal-600" />
          Professional Details
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center">
              <Award className="w-5 h-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm text-gray-500">Registration Number</p>
                <p className="font-medium text-gray-900">
                  {doctor.doctor.registration_number || "Not specified"}
                </p>
              </div>
            </div>
            <div className="flex items-center">
              <Clock className="w-5 h-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm text-gray-500">Experience</p>
                <p className="font-medium text-gray-900">
                  {doctor.doctor.experience_years} years
                </p>
              </div>
            </div>
            <div className="flex items-center">
              <Stethoscope className="w-5 h-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm text-gray-500">Specialties</p>
                <p className="font-medium text-gray-900">
                  {doctor.specialties.map((s:any) => s.name).join(", ")}
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center">
              <IndianRupee className="w-5 h-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm text-gray-500">Consultation Fee</p>
                <p className="font-medium text-gray-900">
                  ₹{doctor.doctor.consultation_fee_cents}
                </p>
              </div>
            </div>
            <div className="flex items-center">
              <Users className="w-5 h-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm text-gray-500">Total Patients</p>
                <p className="font-medium text-gray-900">
                  {
                    doctor?.appointments.filter(
                      (apt:any) => apt.status === "completed"
                    ).length
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {doctor.doctor.name && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-teal-600" />
            Clinic Information
          </h2>
          <div className="space-y-3">
            <h3 className="font-medium text-gray-900">{doctor.doctor.name}</h3>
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
                <p className="mt-2 flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  {doctor.doctor.phone}
                </p>
              )}
              {doctor.doctor.email && (
                <p className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  {doctor.doctor.email}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
   

      {/* Quick Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
          <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Users className="w-6 h-6 text-teal-600" />
          </div>
          <h4 className="text-2xl font-bold text-gray-900 mb-1">
            {doctor.appointments.length}
          </h4>
          <p className="text-sm text-gray-600">Total Appointments</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Star className="w-6 h-6 text-blue-600" />
          </div>
          <h4 className="text-2xl font-bold text-gray-900 mb-1">
            {doctorReviews.length}
          </h4>
          <p className="text-sm text-gray-600">Patient Reviews</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Clock className="w-6 h-6 text-purple-600" />
          </div>
          <h4 className="text-2xl font-bold text-gray-900 mb-1">
            {doctor.doctor.experience_years}
          </h4>
          <p className="text-sm text-gray-600">Years Experience</p>
        </div>
      </div>
    </div>
  );
  const renderReviews = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        Patient Reviews ({doctorReviews.length})
      </h2>

      {doctorReviews.length > 0 ? (
        <div className="space-y-6">
          {doctorReviews.map((review) => (
            <div
              key={review.id}
              className="border-b border-gray-100 pb-6 last:border-0"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {review.patient.firstName.charAt(0)}
                    {review.patient.lastName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">
                      {review.patient.firstName} {review.patient.lastName}
                    </h4>
                    <p className="text-sm text-gray-500">
                      {new Date(review.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  {Array.from({ length: review.rating }, (_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-yellow-400 fill-current"
                    />
                  ))}
                  {Array.from({ length: 5 - review.rating }, (_, i) => (
                    <Star key={i} className="w-4 h-4 text-gray-300" />
                  ))}
                </div>
              </div>
              {review.comment && (
                <p className="text-gray-600 leading-relaxed">
                  {review.comment}
                </p>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Star className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No reviews yet
          </h3>
          <p className="text-gray-600">
            Be the first to review this doctor after your appointment.
          </p>
        </div>
      )}
    </div>
  );

  const renderSchedule = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        Weekly Schedule
      </h2>

      <div className="space-y-4">
        {weeklySchedule.map((day, index) => (
          <div
            key={day.day}
            className={`p-4 rounded-lg border ${
              index % 2 === 0 ? "bg-gray-50" : "bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <h4 className="font-semibold text-gray-900 w-24">{day.day}</h4>
                <div className="flex flex-wrap gap-2">
                  {day.slots.length > 0 ? (
                    day.slots.map((slot, slotIndex) => (
                      <span
                        key={slotIndex}
                        className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium"
                      >
                        {slot}
                      </span>
                    ))
                  ) : (
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                      Closed
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-2">
          Appointment Information
        </h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Each appointment slot is 30 minutes</li>
          <li>• Please arrive 15 minutes before your scheduled time</li>
          <li>• Cancellations must be made at least 2 hours in advance</li>
          <li>• Emergency consultations available on call</li>
        </ul>
      </div>
    </div>
  );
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
          {/* Doctor Profile */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info */}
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
                      {doctor.specialties.map((s:any) => s.name).join(", ")}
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

            {/* Navigation Tabs */}
            <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 w-fit">
              {[
                { key: "overview", label: "Overview" },
                { key: "reviews", label: "Reviews" },
                { key: "schedule", label: "Schedule" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.key
                      ? "bg-white text-teal-600 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === "overview" && renderOverview()}
            {activeTab === "reviews" && renderReviews()}
            {activeTab === "schedule" && renderSchedule()}
          </div>

          {/* Booking Sidebar */}
          <div className="space-y-6">
            {/* Consultation Fee */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Consultation Fee
                </h3>
                <div className="flex items-center text-2xl font-bold text-teal-600">
                  <IndianRupee className="w-6 h-6" />
                  {doctor.consultation_fee_cents}
                </div>
              </div>
              <div className="text-sm text-gray-600">
                <p>• 30-minute consultation</p>
                <p>• Follow-up included</p>
                <p>• Digital prescription</p>
              </div>
            </div>

            {/* Book Appointment */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Book Appointment
              </h3>

              {/* Date Selection */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Date
                </label>
                <select
                  value={selectedDate}
                  onChange={(e) => setSelecteddate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Choose date</option>
                  {availableDates.map((date) => (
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

              {/* Time Selection */}
              {selectedDate && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Available Times
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`px-3 py-2 text-sm border rounded-lg transition-colors ${
                          selectedTime === time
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

              {/* Book Button */}
              <button
                disabled={!selectedDate || !selectedTime}
                className="w-full px-4 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
              >
                Book Appointment
              </button>

              <p className="text-xs text-gray-500 mt-2 text-center">
                You can reschedule or cancel anytime
              </p>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Contact Information
              </h3>
              <div className="space-y-3">
                {doctor.phone && (
                  <div className="flex items-center">
                    <Phone className="w-4 h-4 text-gray-400 mr-3" />
                    <span className="text-gray-900">{doctor.phone}</span>
                  </div>
                )}
                <div className="flex items-center">
                  <Mail className="w-4 h-4 text-gray-400 mr-3" />
                  <span className="text-gray-900">{doctor.email}</span>
                </div>
                {doctor.doctor.name && (
                  <div className="flex items-start">
                    <MapPin className="w-4 h-4 text-gray-400 mr-3 mt-0.5" />
                    <div className="text-gray-900 text-sm">
                      <p className="font-medium">{doctor.doctor.name}</p>
                      {doctor.doctor.address_line1 && (
                        <p>{doctor.doctor.address_line1}</p>
                      )}
                      <p>
                        {doctor.doctor.city}, {doctor.doctor.state}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
