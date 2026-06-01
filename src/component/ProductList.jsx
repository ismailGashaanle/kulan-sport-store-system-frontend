import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { BASE_URL } from '../utils/constatnt'
import { useDispatch, useSelector } from 'react-redux'
import { addProduct } from '../redux/ProductSlice'
import ProductCard from './ProductCard'

const ProductList = () => {
   const products= useSelector((store)=>store?.products?.products)
   const dispatch =useDispatch();
    const [errorMessgae,seterrorMessgae]=useState("")

    const fetchproductList=async()=>{
     if(products.length >0) return 
        try{

            const res = await axios.get(BASE_URL + "/api/v1/product/view",{withCredentials:true})
            console.log(res?.data?.data)
            dispatch(addProduct(res?.data?.data))

        }catch(err){
            seterrorMessgae(err?.response?.data?.message)
        }

    }


    useEffect(()=>{
        fetchproductList()
    },[])

    if(products.length <0) return "not found products"
  return (


    <div id="#products" className='grid grid-cols-2  animate-fade-in md:grid-cols-3 lg:grid-cols-4 m-2 p-4 gap-4'>
       {
        products.map((prod)=>(
            <div key={prod._id}>
                  <ProductCard key={prod} product={prod} />
                  
            </div>
        ))
       }
    </div>
  )
}

export default ProductList



// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import { BASE_URL } from "../utils/constatnt";
// import { useDispatch, useSelector } from "react-redux";
// import { addProduct } from "../Hooks/ProductSlice";
// import ProductCard from "./ProductCard";

// const ProductList = () => {
//   const products = useSelector((store) => store?.products?.products || []);
//   const dispatch = useDispatch();
//   const [errorMessage, setErrorMessage] = useState("");

//   const fetchProductList = async () => {
//     if (products.length > 0) return;

//     try {
//       const res = await axios.get(
//         BASE_URL + "/api/v1/product/view",
//         { withCredentials: true }
//       );

//       dispatch(addProduct(res?.data?.data));
//     } catch (err) {
//       setErrorMessage(err?.response?.data?.message || "Error loading products");
//     }
//   };

//   useEffect(() => {
//     fetchProductList();
//   }, []);

//   return (
//     <div id="products" className="px-6 py-10">

//       <h1 className="text-3xl font-bold text-[var(--secondary-Color)] mb-6">
//         Products
//       </h1>

//       {errorMessage && (
//         <p className="text-red-500 mb-4">{errorMessage}</p>
//       )}

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

//         {products?.map((product) => (
//           <ProductCard key={product._id} product={product} />
//         ))}

//       </div>
//     </div>
//   );
// };

// export default ProductList;