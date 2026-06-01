// // pages/Hero.jsx
// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useSelector } from 'react-redux';
// import { motion } from 'framer-motion';
// import { FaShoppingCart, FaArrowRight } from 'react-icons/fa';

// const Hero = () => {
//   const navigate = useNavigate();
//   const user = useSelector((store) => store?.user);

//   const getDashboardLink = () => {
//     if (!user) return "/products";
//     switch (user?.role) {
//       case "user": return "/dashboard/customer";
//       case "admin": return "/dashboard/admin";
//       case "storekeeper": return "/dashboard/storekeeper";
//       case "InventoryManager": return "/dashboard/inventory";
//       case "sales_staff": return "/dashboard/sales";
//       case "manager": return "/dashboard/manager";
//       default: return "/products";
//     }
//   };

//   return (
//     <div className="relative bg-gradient-to-r from-secondary-Color to-primary-Color overflow-hidden">
//       <div className="absolute inset-0 bg-black/20"></div>
//       <div className="container mx-auto px-4 py-20 lg:py-32 relative z-10">
//         <div className="max-w-2xl">
//           <motion.h1 
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="text-4xl lg:text-6xl font-bold text-white mb-4"
//           >
//             Welcome to <span className="text-accentColor">Kulan Sport</span>
//           </motion.h1>
//           <motion.p 
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.2 }}
//             className="text-xl text-white/90 mb-8"
//           >
//             Your one-stop shop for all sports equipment and accessories. 
//             Quality products at competitive prices with fast delivery.
//           </motion.p>
//           <motion.div 
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.4 }}
//             className="flex flex-col sm:flex-row gap-4"
//           >
//             <button 
//               onClick={() => navigate("/products")}
//               className="bg-white text-secondary-Color px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition flex items-center justify-center gap-2 group"
//             >
//               Shop Now <FaArrowRight className="group-hover:translate-x-1 transition" />
//             </button>
//             {user && (
//               <button 
//                 onClick={() => navigate(getDashboardLink())}
//                 className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-secondary-Color transition flex items-center justify-center gap-2"
//               >
//                 <FaShoppingCart /> Go to Dashboard
//               </button>
//             )}
//           </motion.div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Hero;


import React from 'react'
import { Image_Logo } from '../utils/constatnt'
import { NavLink } from 'react-router-dom'

function Hero() {
  return (
    <div className=' bg-[var(--color-background)] w-full px-4 animate-fade-in '>
    


      <section id="hero" className=' grid grid-cols-1 md:grid-cols-2   items-center gap-2 px-4 py-2'>

        <div className='hero-text flex flex-col gap-3  '>

          <h1 className='text-1xl md:text-3xl font-poppins'> <span className='text-[var(--secondary-Color)] font-bold'>Kulan Sport</span> <span className='text-[var(--primary-Color)] font-bold'>Store</span>  <span className='font-black'>Management System</span> </h1>

          {/* <p className='p-2 leading-8 font-poppins '>
            A modern ecommerce and store management platform designed for  <br></br>
            buying and selling sports products online. Kulan Sport Store Management  <br></br>
             System helps customers shop  easily while enabling administrators, <br></br>
              storekeepers, and inventory managers to efficiently manage products, orders,   <br></br>
            stock, sales, and customer data in one centralized system.
            </p> */}

          <p className='text-gray-600 text-lg leading-9 max-w-2xl font-poppins'>
            Experience the future of sports retail with a powerful and modern
            ecommerce platform built for seamless shopping, smart inventory
            management, and efficient business operations.
            <span className='text-[var(--secondary-Color)] font-semibold'>
              {' '}<span className='text-4xl text-[var(--primary-Color)]'>K</span>ulan Sport <span className='text-[var(--accentColor)] animate-pulse'>Store</span> Management System{' '}
            </span>
            empowers customers, administrators, and storekeepers to manage
            products, orders, sales, stock, and customer data  all from one
            centralized and user-friendly dashboard.
          </p>

            <div className='py-2 flex gap-2 items-center'>
              <button className='bg-[var(--accentColor)]/90 text-white px-6 py-3 font-bold font-poppins rounded-sm cursor-pointer transition-all duration-785 hover:bg-[var(--secondary-Color)]'> 
              
              <NavLink to="/products">Shop Now</NavLink>
              
               </button>
              <button className='bg-[var(--secondary-Color)] hover:opacity-80 text-white px-6 py-3 font-bold font-poppins rounded-sm'>Explore Products</button>
            </div>


        </div>

        <div className='hero-image'>

                <img className='max-w-full ' src={Image_Logo}/>
        </div>
      </section>
 
      


    </div>
  )
}

export default Hero