import React, { useEffect, useState } from 'react'

const UseStatus = () => {
    const [isOnline, setIsOnline] = useState(true);

    useEffect(() => {
        const handleOffline = () => {
            console.log("Offline detected");
            setIsOnline(false)
        }

        const handleOnline = () => {
            console.log("Online detected");
            setIsOnline(true)
        }

        window.addEventListener("offline", handleOffline);
        window.addEventListener("online", handleOnline);

        return () => {
            window.removeEventListener("offline", handleOffline);
            window.removeEventListener("online", handleOnline);
        }
    }, [])

    return isOnline
}

export default UseStatus