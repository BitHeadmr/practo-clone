import React from "react";

const Fotter = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div>
            <h3 className="font-semibold mb-4">Practa</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Press
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Patients</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Search for doctors
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Search for clinics
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Search for hospitals
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Book Diagnostic Tests
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Book Full Body Checkups
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Doctors</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Practa Profile
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  For Doctors
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Ray by Practa
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Practa Reach
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Ray Tab
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">For Hospitals</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Insta by Practa
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Qikwell by Practa
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Practa Profile
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Practa Reach
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Practa Drive
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">More</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Help
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Developers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  PCS T&C
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">
                P
              </span>
            </div>
            <span className="text-xl font-bold">Practa</span>
          </div>
          <p className="text-sm text-gray-400">
            © 2025 Practa. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Fotter;
