import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";
import toast from "react-hot-toast";

function Footer() {

  const handleSubscribe = () => {
    toast.success("Thanks for subscribing 🚀");
  };

  return (
    <footer className="bg-[var(--secondary-Color)] text-white pt-16 pb-6 px-6 md:px-16">

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* BRAND */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold font-poppins">
            Kulan <span className="text-[var(--accentColor)]">Sport</span>
          </h1>

          <p className="text-gray-200 leading-7">
            A modern sports ecommerce & store management system built for
            Hargeisa, Somaliland.
          </p>

          <div className="flex gap-4 text-xl pt-2">
            <FaFacebook className="cursor-pointer hover:text-[var(--accentColor)] transition" />
            <FaInstagram className="cursor-pointer hover:text-[var(--accentColor)] transition" />
            <FaTwitter className="cursor-pointer hover:text-[var(--accentColor)] transition" />
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h2 className="text-xl font-bold mb-4">Quick Links</h2>
          <ul className="space-y-3 text-gray-200">
            <li className="hover:text-[var(--accentColor)] cursor-pointer">Home</li>
            <li className="hover:text-[var(--accentColor)] cursor-pointer">Products</li>
            <li className="hover:text-[var(--accentColor)] cursor-pointer">About</li>
            <li className="hover:text-[var(--accentColor)] cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h2 className="text-xl font-bold mb-4">Contact</h2>

          <div className="space-y-4 text-gray-200">

            <p className="flex items-center gap-2">
              <FaMapMarkerAlt /> Hargeisa, Somaliland
            </p>

            <p className="flex items-center gap-2">
              <FaPhone /> +252 63 0000000
            </p>

            <p className="flex items-center gap-2">
              <FaEnvelope /> support@kulansport.com
            </p>

          </div>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h2 className="text-xl font-bold mb-4">Newsletter</h2>

          <p className="text-gray-200 mb-4">
            Subscribe to get latest updates.
          </p>

          <div className="flex flex-col gap-3">

            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-3 rounded-lg text-black outline-none"
            />

            <button
              onClick={handleSubscribe}
              className="bg-[var(--accentColor)] hover:bg-white hover:text-[var(--secondary-Color)] transition-all duration-300 px-4 py-3 rounded-lg font-bold"
            >
              Subscribe
            </button>

          </div>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="border-t border-white/20 mt-10 pt-6 text-center text-gray-300 text-sm">
        © {new Date().getFullYear()} Kulan Sport Store. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;