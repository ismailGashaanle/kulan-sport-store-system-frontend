// import React from 'react'
// import { FaMapMarkerAlt, FaPhone } from 'react-icons/fa'
// import { MdEmail, MdLocalPhone } from 'react-icons/md'
// import { TiStopwatch } from 'react-icons/ti'

// function Contact() {
//   return (
//     <div className='w-full mx-auto px-4 py-3 animate-fade-in'>


//         <div>
//             <h1 className='text-3xl uppercase text-[var(--secondary-Color)] text-center font-poppins py-4'>Contatc US</h1>
//         </div>

//      <div className='grid grid-cols-1 md:grid-cols-2 md:gap-4 gap-3 py-3  w-full'>

//           <div className='w-full flex flex-col gap-2 py-4  bg-[var(--color-background)] shadow-lg  '>
//             <p className='text-2xl uppercase text-[var(--primary-Color)]'>Get In Touch</p>
//             <span className='ring-1 ring-gray-200'></span>


//             <div className='  w-full grid grid-cols-1 md:grid-cols-2 gap-2'>

//                   <p className='flex flex-col  gap-2'>
//                 <label className='capitalize font-black'>Name</label>
//                 <input className=' mx-1 placeholder:text-sm px-2 ring-1 outline-[var(--accentColor)]  py-2 rounded-sm ring-[var(--secondary-Color)]' placeholder='Enter Your Name'/>
//             </p>
//             <p className='flex flex-col gap-2'>
//                 <label className='capitalize font-black'> Phone </label>
//                 <input  className=' mx-1 placeholder:text-sm  px-2 ring-1 outline-[var(--accentColor)]  py-2 rounded-sm ring-[var(--secondary-Color)]' placeholder="+252 6373******"/>
//             </p>
//             </div>

          
//             <p className='flex flex-col gap-2'>
//                 <label className='capitalize font-black'>Email</label>
//                 <input className='w-full md:w-6/12  mx-1 placeholder:text-sm px-2 ring-1 outline-[var(--accentColor)]  py-2 rounded-sm ring-[var(--secondary-Color)]' placeholder='Example@gamil.com'/>
//             </p>
//             <p className='flex flex-col gap-2'>
//                 <label className='capitalize font-black'>Message</label>
//                  <textarea className='w-full md:w-8/12 h-py-2 max-h-[180px] h-26 min-h-16  mx-1 placeholder:text-sm px-2 ring-1 outline-[var(--accentColor)] max-w-full  py-2 rounded-sm ring-[var(--secondary-Color)]' name="" id=""></textarea>
//             </p>
//             <p className='flex flex-col gap-2'>
                
//                  <button className='bg-[var(--primary-Color)] w-8/12 md:w-4/12 px-6 py-3 text-white rounded-md'>Send Message</button>
//             </p>
//         </div>
//         <div className='max-w-full bg-[var(--color-background)] '>
            
//             <div className='text-[var(--accentColor)] font-bold capitalize text-2xl px-3'>
//                 <h1>Conatct Information</h1>
//             </div>

//             <div className='w-full grid shadow-lg bg-white  ring-1 ring-gray-50 py-3  md:w-10/12 grid-cols-1 gap-4 py-2 px-3'>
              
//               <div className='grid grid-cols-1 w-full md:grid-cols-2'>
//                  <span className='flex  rounded-sm gap-2 items-start '>
//                  <span className='text-red-500 text-2xl'><MdLocalPhone className='' /></span>
//               <span className='flex  text-sm flex-col '>
//                   <label>phone</label>
//                   <span>+252 63****773</span>
//               </span>
//                </span>


//                  <span className='flex  rounded-sm gap-2 items-start '>
//                  <span className='text-red-500 text-2xl'><FaMapMarkerAlt className='' /></span>
//               <span className='flex  text-sm flex-col '>
//                   <label>Address</label>
//                   <span>Hargeisa Road Number 1 J883</span>
//               </span>
//                </span>

//               </div>



//                  <span className='flex  rounded-sm gap-2 items-start '>
//                  <span className='text-red-500 text-2xl'><MdEmail className='' /></span>
//               <span className='flex  text-sm flex-col '>
//                   <label>Email</label>
//                   <span>OfficeKulan@gmail.com</span>
//               </span>
//                </span>


//             </div>
  

//        <div className='py-7'>
//             <span className='flex flex-col  rounded-sm gap-2 items-start '>
//                 <h1 className='font-bold text-3xl text-[var(--secondary-Color)]'>  Business Hours </h1>

//                  <span className='text-[var(--accentColor)] text-2xl md:text-5xl animate-spin'><TiStopwatch  className='' /></span>
//               <span className='flex mt-6 text-lg   '>
//                   <label>Saturday-tuesday</label>
//                   <span>7:00AM 10:00PM</span>
//                   {/* <span>Hargeisa Road Number 1 J883</span> */}
//               </span>
//                </span>
//        </div>

            
  
//         </div>
//      </div>
      
//     </div>
//   )
// }

// export default Contact


import React from "react";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";
import { MdLocalPhone, MdEmail } from "react-icons/md";
import { TiStopwatch } from "react-icons/ti";

import { motion } from "framer-motion";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();

    toast.success("Message sent successfully 🚀");

    Swal.fire({
      title: "Thank you!",
      text: "We received your message and will contact you soon.",
      icon: "success",
      confirmButtonColor: "#042251",
    });
  };

  return (
    <section className="w-full px-6 md:px-16 py-16 bg-[var(--color-background)]">

      {/* TITLE */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl text-center font-bold text-[var(--secondary-Color)] mb-10 font-poppins uppercase"
      >
        Contact Us
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-7xl mx-auto">

        {/* FORM */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="bg-white shadow-2xl rounded-2xl p-6 md:p-10 space-y-5"
        >

          <h2 className="text-2xl font-bold text-[var(--primary-Color)]">
            Get In Touch
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Your Name"
              className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-[var(--accentColor)]"
              required
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-[var(--accentColor)]"
              required
            />

          </div>

          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-[var(--accentColor)]"
            required
          />

          <textarea
            rows="5"
            placeholder="Your Message..."
            className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-[var(--accentColor)]"
            required
          ></textarea>

          <button
            type="submit"
            className="w-full bg-[var(--primary-Color)] text-white py-3 rounded-lg font-bold hover:bg-[var(--secondary-Color)] transition-all duration-300"
          >
            Send Message
          </button>

        </motion.form>

        {/* CONTACT INFO */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >

          <div className="bg-white shadow-xl rounded-2xl p-6 space-y-5">

            <h2 className="text-2xl font-bold text-[var(--secondary-Color)]">
              Contact Information
            </h2>

            <div className="space-y-4 text-gray-700">

              <div className="flex items-start gap-3">
                <MdLocalPhone className="text-2xl text-[var(--primary-Color)]" />
                <div>
                  <p className="font-semibold">Phone</p>
                  <p>+252 63****773</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-2xl text-[var(--primary-Color)]" />
                <div>
                  <p className="font-semibold">Address</p>
                  <p>Hargeisa Road Number 1, J883</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MdEmail className="text-2xl text-[var(--primary-Color)]" />
                <div>
                  <p className="font-semibold">Email</p>
                  <p>OfficeKulan@gmail.com</p>
                </div>
              </div>

            </div>

          </div>

          {/* BUSINESS HOURS */}
          <div className="bg-[var(--secondary-Color)] text-white rounded-2xl p-6 shadow-xl">

            <h2 className="text-2xl font-bold mb-3">
              Business Hours
            </h2>

            <div className="flex items-center gap-4">
              <TiStopwatch className="text-5xl animate-spin text-[var(--accentColor)]" />

              <div>
                <p className="font-semibold">Saturday - Tuesday</p>
                <p>7:00 AM - 10:00 PM</p>
              </div>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Contact;