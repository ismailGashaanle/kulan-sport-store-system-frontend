// component/ProductCard.jsx
import React from 'react'
import { FaShoppingCart } from 'react-icons/fa'
import { IoLogoUsd } from 'react-icons/io'
import UseCreateOrder from '../Hooks/CreateOrder'
import useProductDeatils from '../Hooks/useProductDeatils'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'

function ProductCard({ product }) {
    const navigate = useNavigate();
    const productDetail = useProductDeatils();
    const createNewOrder = UseCreateOrder();
    const user = useSelector((store) => store?.user);

    if (!product) {
        return <div className="text-center py-10 text-gray-500">Product not available</div>;
    }

    const { price, category, quantity, productName, productImage, _id } = product;

    const handleCardClick = async () => {
        await productDetail(_id);
        // Use setTimeout to ensure state update completes before navigation
        setTimeout(() => {
            navigate("/productdeatils");
        }, 100);
    };

    const handleAddToCart = async (e) => {
        e.stopPropagation(); // Prevent triggering card click
        
        if (!user) {
            toast.error("Please login to add items to cart");
            navigate("/login");
            return;
        }
        
        await createNewOrder(_id);
    };

    return (
        <div 
            className='flex flex-col gap-4 relative product-card hover:backdrop-blur-lg w-full shadow-xl hover:shadow-2xl cursor-pointer bg-white ring-1 ring-[var(--accentColor)]/20 p-3 rounded-md transition-all duration-300 hover:scale-105'
            onClick={handleCardClick}
        >
            <img 
                className='w-full h-48 object-cover rounded-md' 
                src={productImage || "https://via.placeholder.com/300"} 
                alt={productName} 
            />
            
            <h1 className='text-lg md:text-2xl transition-colors duration-300 text-[var(--secondary-Color)] font-poppins font-bold line-clamp-1'>
                {productName}
            </h1>
            
            <span className='flex items-center justify-between'>
                <span className='flex text-[var(--accentColor)] font-bold font-poppins text-lg md:text-2xl hover:text-[var(--primary-Color)] items-center'>
                    <IoLogoUsd className='font-bold' />{price}
                </span>
                <span className='flex bg-gray-100 shadow-lg rounded-full px-4 py-1 items-center gap-2 text-sm'>
                    {quantity} items left
                </span>
            </span>
            
            <span className='transition-colors duration-300 bg-[var(--accentColor)] px-3 py-1 rounded-full text-white absolute top-3 left-3 text-xs'>
                {category}
            </span>

         {
       user?.role ==="user" &&(
           <button 
                className='capitalize text-md hover:bg-[var(--primary-Color)] transition-all duration-300 flex items-center justify-center gap-2 md:text-lg bg-[var(--secondary-Color)] px-6 rounded-lg py-2 text-white font-semibold w-full'
                onClick={handleAddToCart}
                disabled={quantity === 0}
            >
                <FaShoppingCart />
                <span>{quantity === 0 ? "Out of Stock" : "Add to Cart"}</span>
            </button>
       )
          }
        </div>
    );
}

export default ProductCard;