import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Offline = () => {
    const navigate = useNavigate()

    useEffect(() => {
        // Automatically redirect when back online
        const handleOnline = () => {
            navigate('/')
            window.location.reload()
        }

        window.addEventListener('online', handleOnline)

        return () => {
            window.removeEventListener('online', handleOnline)
        }
    }, [navigate])

    return (
        <div className='min-h-screen flex flex-col items-center justify-center bg-background'>
            <div className='text-center animate-fade-in'>
                {/* Animated Icon */}
                <div className='text-8xl mb-6 animate-float'>
                    <div className='relative'>
                        📡
                        <div className='absolute -top-2 -right-2 w-4 h-4 bg-redColor rounded-full animate-pulse'></div>
                    </div>
                </div>
                
                {/* Title */}
                <h1 className='text-5xl font-bold mb-3' style={{ color: 'var(--secondary-Color)' }}>
                    You're Offline
                </h1>
                
                {/* Subtitle */}
                <p className='text-gray-600 mb-8 text-lg max-w-md mx-auto'>
                    Oops! It seems you've lost your internet connection. 
                    Please check your network settings and try again.
                </p>
                
                {/* Decorative Line */}
                <div className='w-24 h-1 mx-auto mb-8 rounded-full' style={{ backgroundColor: 'var(--accentColor)' }}></div>
                
                {/* Action Buttons */}
                <div className='space-x-4'>
                    <button 
                        onClick={() => window.location.reload()}
                        className='px-8 py-3 rounded-lg text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg'
                        style={{ backgroundColor: 'var(--secondary-Color)' }}
                        onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--redColor)'}
                        onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--secondary-Color)'}
                    >
                        🔄 Try Again
                    </button>
                    
                    <button 
                        onClick={() => navigate('/')}
                        className='px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105'
                        style={{ 
                            backgroundColor: 'transparent',
                            color: 'var(--secondary-Color)',
                            border: `2px solid var(--secondary-Color)`
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.backgroundColor = 'var(--secondary-Color)'
                            e.target.style.color = 'white'
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.backgroundColor = 'transparent'
                            e.target.style.color = 'var(--secondary-Color)'
                        }}
                    >
                        🏠 Go to Home
                    </button>
                </div>
                
                {/* Help Text */}
                <p className='text-sm text-gray-400 mt-8'>
                    💡 Tip: Check your WiFi or mobile data connection
                </p>
            </div>
        </div>
    )
}

export default Offline