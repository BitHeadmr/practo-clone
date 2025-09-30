import { Clock, IndianRupee, MapPin, Star } from "lucide-react";
import Link from "next/link";
import React from "react";

const DoctorCard = ({ doctor }: any) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 p-6">
      <div className="flex items-start space-x-4">
        {/* Doctor Avatar */}
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
            {doctor.name.charAt(0)}
          </div>
        </div>

        {/* Doctor Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                Dr. {doctor.name}
              </h3>
              <p className="text-sm text-gray-600 mb-2">
                {doctor.specialities.map((s: any) => s.name).join(", ")}
              </p>
              <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                {doctor.experience_years && (
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {doctor.experience_years} years exp.
                  </div>
                )}
                {doctor.location && (
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {doctor.location}
                  </div>
                )}
              </div>
            </div>

            <div className="text-right">
              <div className="flex items-center text-lg font-semibold text-gray-900">
                <IndianRupee className="w-4 h-4" />
                {doctor.fee}
              </div>
            </div>
          </div>

          {doctor.about && (
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">
              {doctor.about}
            </p>
          )}

          <div className="flex items-center justify-between">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              Available Today
            </span>
            <Link
              href={`/doctor/${doctor.id}`}
              className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-medium text-sm"
            >
              View Profile
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
