import React from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaShoppingBasket, FaUsers } from "react-icons/fa";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

function About() {

  const handleVisit = () => {

    toast.success("Welcome to Kulan Sport Store 🚀");

    Swal.fire({
      title: "Kulan Sport Store",
      text: "Thank you for visiting our platform in Hargeisa Somaliland.",
      icon: "success",
      confirmButtonColor: "#042251",
    });
  };

  return (
    <section
      id="about"
      className="w-full bg-[var(--color-background)] py-16 px-6 md:px-16 overflow-hidden"
    >

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-7"
        >

          <div>
            <p className="text-[var(--accentColor)] font-semibold tracking-[4px] uppercase">
              About Us
            </p>

            <h2 className="text-4xl md:text-6xl font-bold font-poppins leading-tight text-gray-900">
              Empowering Sports Retail in
              <span className="text-[var(--secondary-Color)]">
                {" "}Hargeisa, Somaliland
              </span>
            </h2>
          </div>

          <p className="text-gray-600 leading-9 text-lg font-poppins max-w-2xl">
            Kulan Sport Store Management System is a modern ecommerce and
            inventory management platform designed to revolutionize sports
            retail businesses across Somaliland. We provide seamless online
            shopping experiences while helping businesses efficiently manage
            products, inventory, sales, customers, and store operations.
          </p>

          {/* FEATURES */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4">

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-xl rounded-2xl p-6 border border-gray-100"
            >
              <FaShoppingBasket className="text-4xl text-[var(--secondary-Color)] mb-4" />

              <h3 className="text-2xl font-bold text-gray-900">
                Smart Store
              </h3>

              <p className="text-gray-500 mt-2 text-sm">
                Modern ecommerce management solution.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-xl rounded-2xl p-6 border border-gray-100"
            >
              <FaUsers className="text-4xl text-[var(--primary-Color)] mb-4" />

              <h3 className="text-2xl font-bold text-gray-900">
                Customers
              </h3>

              <p className="text-gray-500 mt-2 text-sm">
                Better customer experience and engagement.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-xl rounded-2xl p-6 border border-gray-100"
            >
              <FaMapMarkerAlt className="text-4xl text-[var(--accentColor)] mb-4" />

              <h3 className="text-2xl font-bold text-gray-900">
                Location
              </h3>

              <p className="text-gray-500 mt-2 text-sm">
                Hargeisa Somaliland East Africa.
              </p>
            </motion.div>

          </div>

        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >

          {/* MAP */}
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-200">

            <iframe
              title="Hargeisa Somaliland Map"
              src="https://www.google.com/maps?q=Hargeisa,Somaliland&output=embed"
              className="w-full h-[450px] border-0"
              loading="lazy"
              allowFullScreen
            ></iframe>

          </div>

          {/* LOCATION CARD */}
          <div className="bg-gradient-to-r from-[var(--secondary-Color)] to-[var(--primary-Color)] text-white rounded-3xl p-8 shadow-2xl">

            <h3 className="text-3xl font-bold font-poppins mb-3">
              Our Main Branch
            </h3>

            <p className="leading-8 text-gray-200 text-lg">
              Hargeisa, Somaliland <br />
              East Africa
            </p>

            <button
              onClick={handleVisit}
              className="mt-6 bg-white text-[var(--secondary-Color)] px-7 py-3 rounded-xl font-bold hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Visit Our Store
            </button>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default About;