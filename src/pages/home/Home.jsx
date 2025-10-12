import React from 'react'
import Navbar from '../../components/Navbar'
import Pic from '../../assets/e-c.png'
import ProductCard from './ProductCard'
import TestimonialCard from './TestimonialCard'
import Footer from '../../components/Footer'
const CUSTOMERREVIEW = [
    {
        title: "10k",
        subtitle: "Happy Customers"
    },
    {
        title: "99%",
        subtitle: "Satisfaction Rate"
    },
    {
        title: "24/7",
        subtitle: "Customer Support"
    }
]


const Home = () => {
    return (
        <>
            <div>
                <Navbar />
                <div className="h-screen bg-gradient-to-br from-[#0F172A] via-[#1E40AF] to-[#7F1D1D]">
                    <div className="container mx-auto h-full grid grid-cols-2 items-center">
                        {/* Left: Text section */}
                        <div className="flex flex-col space-y-6">
                            <h1 className="text-5xl font-bold text-white">
                                Luxury
                                <span className="bg-gradient-to-r from-[#4664c4] to-[#9e4444] bg-clip-text text-transparent">
                                    Redefined
                                </span>
                            </h1>
                            <p className="text-gray-200 text-xl">
                                Discover our exclusive collection of premium products crafted for those
                                who appreciate the finest things in life.
                            </p>
                            <div className='flex gap-5'>
                                <button className="bg-gradient-to-r from-[#4664c4] to-[#9e4444] py-3 px-6 rounded-md text-white font-semibold cursor-pointer hover:opacity-90 transition">
                                    Shop Collection
                                </button>
                                <button className="bg-white    py-3 px-6 rounded-md text-white font-semibold cursor-pointer hover:opacity-90 transition hover:bg-[#1E40AF]">
                                    Watch Story
                                </button>
                            </div>
                            <div className="flex flex-wrap justify-start gap-10">
                                {CUSTOMERREVIEW?.map((item, index) => (
                                    <div key={index} className="text-white text-center">
                                        <h1 className="text-3xl font-bold">{item.title}</h1>
                                        <p className="text-lg mt-2">{item.subtitle}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* Right: Image section */}
                        <div className="flex justify-center items-center">
                            <div className="relative">
                                {/* Image */}
                                <img
                                    src={Pic}
                                    alt="Luxury product"
                                    className="w-3/4 drop-shadow-2xl rounded-2xl"
                                />

                                {/* Overlay Box with blur */}
                                <div className="absolute bottom-3.5 left-6 w-full max-w-sm sm:max-w-md md:max-w-lg  p-5 py-2  rounded-xl bg-white/20 backdrop-blur-md">
                                    <div className="flex justify-between items-center">
                                        <div className="text-white">
                                            <h1>Featured Collection</h1>
                                            <p>Starting from $299</p>
                                        </div>
                                        <div>
                                            <button className="bg-[#9e4444] py-2 px-3 cursor-pointer text-white hover:bg-[#6b2727] rounded-md">
                                                Explore
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='mt-10' >
                    <ProductCard />
                </div>
                <div className='mt-10'>
                    <TestimonialCard />
                </div>
                <div className='mt-10'>
                    <Footer />
                </div>
            </div>

        </>
    )
}

export default Home