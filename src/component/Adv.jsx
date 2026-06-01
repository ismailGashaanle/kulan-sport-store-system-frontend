// component/Adv.jsx
import React, { useState, useEffect } from 'react'

const Adv = () => {
    const [isVisible, setIsVisible] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false)
        }, 5000)
        return () => clearTimeout(timer)
    }, [])

    if (!isVisible) return null

    return (
        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-2 px-4 text-center relative">
            <p className="text-sm font-semibold">
                🎉 Special Offer! Get 20% off on all products. Use code: SPORT20 🎉
            </p>
            <button 
                onClick={() => setIsVisible(false)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-200"
            >
                ✕
            </button>
        </div>
    )
}

export default Adv