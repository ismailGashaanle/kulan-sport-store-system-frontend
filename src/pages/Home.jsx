// import React from 'react'
// import Hero from './Hero'
// import About from './About'
// import Contact from './Contact';
// import ProductCard from '../component/ProductCard';
// import ProductDetails from '../component/ProductDetails';
// import ProductList from '../component/ProductList';

// const Home = () => {
//   return (
//     <div>
      
//       <Hero/>
//       <About/>
//       <Contact/>
//       <ProductList  />


//     </div>
//   )
// }

// export default Home


// pages/Home.jsx
 

// pages/Home.jsx
 


// pages/Home.jsx
import React from 'react';
import Hero from './Hero';
import ProductList from '../component/ProductList';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />
      <ProductList />
    </motion.div>
  );
};

export default Home;