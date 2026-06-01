import axios from 'axios'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { BASE_URL } from '../utils/constatnt'
import { useNavigate } from 'react-router-dom'
import { RemoveUser } from '../redux/UserSlice'
import Home from '../pages/Home'
import Navbar from './Navbar'

function UserDashborad() {

     const user =useSelector((store)=>store?.user)
     const dispatch=useDispatch();
     const navigate=useNavigate();
   
 
useEffect(()=>{
    
     if(!user){
         <h1>please login</h1>
         navigate("/")
          return  
     }
},[user,navigate])
     

//     if(user === null){

//      return    navigate("login")

 
// }

 

  return  (
   
    <div>
         {/* <Navbar/>
        <Home/>  */}
     <div className='flex items-center w-[90%] px-6 justify-between gap-2'>
          

 
      
     </div>
    </div>
  )
}

export default UserDashborad
