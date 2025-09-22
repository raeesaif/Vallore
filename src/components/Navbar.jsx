import React from 'react'
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
const NAVLINK = [
    {
        title: "New Arrivals",
        link: "#"
    },
    {
        title: "Electionics",
        link: "#"
    },
    {
        title: "Fashion",
        link: "#"
    },
    {
        title: "Accessories",
        link: "#"
    },
    {
        title: "Sale",
        link: "#"
    }
]


const Navbar = () => {
    return (
        <>
            <div className='container mx-auto ' >
                <div className='bg-transparent py-3 px-3 ' >
                    <div className='flex justify-between gap-10 items-center' >
                        <h1 className='bg-gradient-to-l from-[#1E40AF] to-[#7F1D1D]  font-bold bg-clip-text text-transparent inline-block text-2xl cursor-pointer '>E-Commerce</h1>
                        <div className='flex gap-10 font-semibold text-xl ' >
                            {NAVLINK?.map((item, index) => (
                                <div key={index}>
                                    <a href={item.link} className='hover:text-[#1E40AF] ' >{item.title}</a>
                                </div>
                            ))}
                        </div>
                        {/* Search Box */}
                        <div className="relative">
                            <SearchOutlinedIcon className="absolute top-1/2 left-2 -translate-y-1/2 text-gray-500" />
                            <input
                                type="text"
                                placeholder="Search Product..."
                                className="py-3 pl-10 pr-3 w-full border-2 bg-gray-100 rounded-lg border-none  focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                            />
                        </div>
                        <div>
                            <FavoriteBorderOutlinedIcon className='text-3xl cursor-pointer hover:text-[#1E40AF]' />
                            <ShoppingCartOutlinedIcon className='text-3xl cursor-pointer hover:text-[#1E40AF] ml-5' />
                            <PersonOutlinedIcon className='text-3xl cursor-pointer hover:text-[#1E40AF] ml-5' />
                        </div>
                    </div>

                </div>
            </div>


        </>
    )
}

export default Navbar