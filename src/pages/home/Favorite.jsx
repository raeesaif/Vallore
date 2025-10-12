import React from 'react'
import Navbar from '../../components/Navbar'
import { AiFillHeart } from "react-icons/ai";
const Favorite = () => {
    return (
        <>
            <div>
                <Navbar />
            </div>
            <div className='container mx-auto mt-28' >
                <div className='flex items-center gap-3  ' >
                    <p className="w-12 h-12 flex items-center justify-center bg-gradient-to-r from-[#4664c4] to-[#9e4444] rounded-full text-white font-semibold cursor-pointer     ">
                        <AiFillHeart className='text-3xl  text-white' />
                    </p>
                    <h1 className='text-[#0F172A] text-3xl font-bold ' >My Wishlist</h1>
                </div>

            </div>
        </>
    )
}

export default Favorite