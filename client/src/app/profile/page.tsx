"use client";
import FullScreenLoader from "@/components/FullScreenLoader";
import { useAuth } from "@/context/auth-context";
import axiosInstance from "@/context/axiosInstance";
import { Doctor, mockAppointments, mockReviews } from "@/lib/mock-data";
import {
  Calendar,
  Clock,
  Edit,
  Mail,
  MapPin,
  Phone,
  Plus,
  Star,
  User,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const page = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<
    "appointments" | "reviews" | "profile"
  >("appointments");
  const [appointmentFilter, setAppointmentFilter] = useState<
    "all" | "upcoming" | "past"
  >("all");
  const [showEditProfile, setShowEditProfile] = useState(false);
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [currentUser, setcurrentUser] = useState<any>(null);
  // const currentUser = {
  //   id: "patient1",
  //   firstName: "John",
  //   lastName: "Doe",
  //   email: "john.doe@example.com",
  //   phone: "+91-98765-43213",
  //   gender: "Male",
  //   dob: "1990-05-15",
  //   role: "patient" as const,
  // };
  useEffect(() => {
    if (!user?.id) return;
    const fetchprofile = async () => {
      try {
        const res = await axiosInstance.get(`/auth/${user.id}`);
        setcurrentUser(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchprofile();
  }, [user]);
  if (loading) return <FullScreenLoader />;
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            User not found
          </h2>
          <Link href="/doctor" className="text-teal-600 hover:text-teal-700">
            ← Back to doctors
          </Link>
        </div>
      </div>
    );
  }
  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };
  const userAppointemnents = mockAppointments.filter(
    (apt) => apt.patientId === currentUser.id
  );
  const filteredappointment = currentUser.appointments.filter((apt: any) => {
    const appointmentdate = new Date(apt.appointment_date);
    const now = new Date();
    if (appointmentFilter === "upcoming") {
      return appointmentdate >= now;
    } else if (appointmentFilter === "past") {
      return appointmentdate < now;
    }
    return true;
  });
  const userreviews = mockReviews.filter((rev) => rev.patientId === "patient1");
  const renderAppointments = () => (
    <div className="space-y-6">
      {/* Filter Tabs */}
      <div className="flex items-center justify-between">
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          {[
            { key: "all", label: "All" },
            { key: "upcoming", label: "Upcoming" },
            { key: "past", label: "Past" },
          ].map((filter) => (
            <button
              key={filter.key}
              onClick={() => setAppointmentFilter(filter.key as any)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                appointmentFilter === filter.key
                  ? "bg-white text-teal-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <button
          className="flex items-center px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
          onClick={() => router.push("/doctor")}
        >
          <Plus className="w-4 h-4 mr-2" />
          Book Appointment
        </button>
      </div>

      {/* Appointments List */}
      {filteredappointment.length > 0 ? (
        <div className="space-y-4">
          {filteredappointment.map((appointment: any,index:any) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {appointment.doctor_name.charAt(0)}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      Dr. {appointment.doctor_name}{" "}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {appointment.specialties.map((s: any) => s).join(", ")}
                    </p>

                    <div className="flex flex-col space-y-2 text-sm text-gray-500">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(appointment.appointment_date).toDateString()}
                      </div>

                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {new Date(
                          appointment.appointment_date
                        ).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                      {appointment.name && (
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          <span>
                            {appointment.name} — {appointment.address_line1},{" "}
                            {appointment.city}, {appointment.state}{" "}
                            {appointment.pincode}
                          </span>
                        </div>
                      )}
                      {appointment.phone && (
                        <div className="flex items-center">
                          📞 <span className="ml-1">{appointment.phone}</span>
                        </div>
                      )}
                      {appointment.email && (
                        <div className="flex items-center">
                          ✉️ <span className="ml-1">{appointment.email}</span>
                        </div>
                      )}
                    </div>

                    {appointment.notes && (
                      <p className="text-sm text-gray-600 mt-2">
                        <strong>Notes:</strong> {appointment.notes}
                      </p>
                    )}
                  </div>
                </div>

                <div className="text-right">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                      appointment.status
                    )}`}
                  >
                    {appointment.status}
                  </span>

                  <div className="mt-3 space-x-2">
                    {appointment.status === "confirmed" &&
                      new Date(appointment.appointment_date) > new Date() && (
                        <>
                          <button className="text-sm text-teal-600 hover:text-teal-700 font-medium">
                            Reschedule
                          </button>
                          <button className="text-sm text-red-600 hover:text-red-700 font-medium">
                            Cancel
                          </button>
                        </>
                      )}
                    {appointment.status === "completed" && (
                      <button className="text-sm text-teal-600 hover:text-teal-700 font-medium">
                        Write Review
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No appointments found
          </h3>
          <p className="text-gray-600 mb-4">
            {appointmentFilter === "upcoming"
              ? "You have no upcoming appointments."
              : appointmentFilter === "past"
              ? "You have no past appointments."
              : "You haven't booked any appointments yet."}
          </p>
          <button className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
            Book Your First Appointment
          </button>
        </div>
      )}
    </div>
  );

  const renderReviews = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">My Reviews</h3>
        <span className="text-sm text-gray-600">
          {userreviews.length} reviews
        </span>
      </div>

      {userreviews.length > 0 ? (
        <div className="space-y-4">
          {userreviews.map((review) => {
            const doctor = Doctor.find((d) => d.userId === review.doctorId);
            return (
              <div
                key={review.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {doctor?.user.firstName.charAt(0)}
                      {doctor?.user.lastName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        Dr. {doctor?.user.firstName} {doctor?.user.lastName}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {doctor?.specialties.map((s) => s.name).join(", ")}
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
                  </div>
                </div>

                {review.comment && (
                  <p className="text-gray-700 mb-3">{review.comment}</p>
                )}

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{new Date(review.createdAt).toLocaleDateString()}</span>
                  <button className="text-teal-600 hover:text-teal-700 font-medium">
                    Edit Review
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <Star className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No reviews yet
          </h3>
          <p className="text-gray-600">
            Complete appointments to leave reviews for doctors.
          </p>
        </div>
      )}
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Personal Information
          </h3>
          <button
            onClick={() => setShowEditProfile(true)}
            className="flex items-center px-4 py-2 text-teal-600 border border-teal-600 rounded-lg hover:bg-teal-50 transition-colors"
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit Profile
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <p className="text-gray-900">
                {currentUser.first_name} {currentUser.last_name}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <div className="flex items-center">
                <Mail className="w-4 h-4 text-gray-400 mr-2" />
                <p className="text-gray-900">{currentUser.email}</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone
              </label>
              <div className="flex items-center">
                <Phone className="w-4 h-4 text-gray-400 mr-2" />
                <p className="text-gray-900">{currentUser.phone}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gender
              </label>
              <p className="text-gray-900">{currentUser.gender}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date of Birth
              </label>
              <p className="text-gray-900">
                {new Date(currentUser?.dob).toLocaleDateString()}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Age
              </label>
              <p className="text-gray-900">
                {new Date().getFullYear() -
                  new Date(currentUser?.dob).getFullYear()}{" "}
                years
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Account Statistics */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
          <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Calendar className="w-6 h-6 text-teal-600" />
          </div>
          <h4 className="text-2xl font-bold text-gray-900 mb-1">
            {currentUser.appointments.length}
          </h4>
          <p className="text-sm text-gray-600">Total Appointments</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Star className="w-6 h-6 text-blue-600" />
          </div>
          <h4 className="text-2xl font-bold text-gray-900 mb-1">
            {userreviews.length}
          </h4>
          <p className="text-sm text-gray-600">Reviews Given</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <User className="w-6 h-6 text-purple-600" />
          </div>
          <h4 className="text-2xl font-bold text-gray-900 mb-1">
            {currentUser?.dob
              ? new Date().getFullYear() -
                new Date(currentUser.dob).getFullYear()
              : ""}
          </h4>
          <p className="text-sm text-gray-600">Years Old</p>
        </div>
      </div>
    </div>
  );
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
              {currentUser.first_name.charAt(0)}
              {currentUser.last_name.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {currentUser.first_name} {currentUser.last_name}
              </h1>
              <p className="text-gray-600">Patient Dashboard</p>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-8 w-fit">
          {[
            { key: "appointments", label: "Appointments", icon: Calendar },
            { key: "reviews", label: "Reviews", icon: Star },
            { key: "profile", label: "Profile", icon: User },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? "bg-white text-teal-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <tab.icon className="w-4 h-4 mr-2" />
              {tab.label}
            </button>
          ))}
        </div>
        {/* Tab Content */}
        {activeTab === "appointments" && renderAppointments()}
        {activeTab === "reviews" && renderReviews()}
        {activeTab === "profile" && renderProfile()}
      </div>
    </div>
  );
};

export default page;
