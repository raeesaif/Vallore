import React from 'react'

import { FiFacebook } from "react-icons/fi";
import { CiTwitter } from "react-icons/ci";
import { IoLogoInstagram } from "react-icons/io";
import { AiOutlineYoutube } from "react-icons/ai";

// mui icons
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import FmdGoodOutlinedIcon from '@mui/icons-material/FmdGoodOutlined';
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';

const FOOTERSECTION = [
    {
        title: "Quick Links",
        links: [
            {
                label: "New Arrivals",
                path: "#"
            },
            {
                label: "Best Sellers",
                path: "#"
            },
            {
                label: "Sale",
                path: "#"
            },
            {
                label: "Electronics",
                path: "#"
            },
            {
                label: "Fashion",
                path: "#"
            },
            {
                label: "Accessories",
                path: "#"
            },
        ]
    },
    {
        title: "Customer Service",
        links: [
            {
                label: "Contact Us",
                path: "#"
            },
            {
                label: "Shipping Info",
                path: "#"
            },
            {
                label: "Returns",
                path: "#"
            },
            {
                label: "Size Guide",
                path: "#"
            },
            {
                label: "Track Order",
                path: "#"
            },
            {
                label: "FAQ",
                path: "#"
            },
        ]
    },
]


const SOCIALICON = [
    {
        icon: <FiFacebook />,
        path: "#"
    },
    {
        icon: <CiTwitter />,
        path: "#"
    },
    {
        icon: <IoLogoInstagram />,
        path: "#"
    },
    {
        icon: <AiOutlineYoutube />,
        path: "#"
    }
]


const CONTENTICON = [
    {
        icon: <EmailOutlinedIcon />,
        label: "support@luxstore.com",
        path: "#"
    },
    {
        icon: <LocalPhoneOutlinedIcon />,
        label: "+1 (555) 123-4567",
        path: "#"
    },
    {
        icon: <FmdGoodOutlinedIcon />,
        label: "New York, NY 10001",
        path: "#"
    },

]

const TERMS = [
    {
        label: "Privacy Policy",
        path: "#"
    },
    {
        label: "Terms of Service",
        path: "#",
    },
    {
        label: "Cookie Policy",
        path: "#"
    }
]


const Footer = () => {
    return (
        <>
            <footer className='bg-[#0F172A]  text-white py-10'  >
                <div className='container mx-auto  md:text-left text-center' >
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:text-left lg:grid-cols-4 gap-8 border-b border-gray-600 pb-6' >
                        {/* company info */}
                        <div>
                            <h1 className='bg-gradient-to-l from-[#1E40AF] to-[#7F1D1D]  font-bold bg-clip-text text-transparent inline-block text-2xl cursor-pointer '>E-Commerce</h1>
                            <p className='text-gray-400 mt-8 ' >Premium products for the modern lifestyle. Discover luxury that defines excellence and sophistication.</p>
                            <div className='flex items-center gap-3 mt-2.5' >
                                {SOCIALICON?.map((items, index) => (
                                    <div key={index} className='text-white text-2xl hover:bg-sky-500 py-2 px-3 rounded-md cursor-pointer'  >
                                        <a href={items.path}>
                                            {items.icon}
                                        </a>
                                    </div>
                                ))}
                            </div>

                        </div>
                        {/* links */}
                        {FOOTERSECTION?.map((section) => (
                            <div key={section?.title}  >
                                <h5 className='text-white text-2xl font-medium mb-8'  >
                                    {section?.title}
                                </h5>
                                <div className='flex flex-col gap-3 text-gray-400 ' >
                                    {section?.links.map((link) => (
                                        <a key={link?.label} href={link?.path}
                                            className="hover:text-sky-600"
                                        >
                                            {link?.label}
                                        </a>
                                    ))}
                                </div>

                            </div>
                        ))}



                        {/* last  */}
                        <div>
                            <h6 className='text-white text-2xl font-medium mb-8 ' >Stay Updated</h6>
                            <p className='text-gray-400' >Subscribe to our newsletter for exclusive offers and latest updates</p>
                            <div className='mt-7' >
                                <input
                                    type="text"
                                    placeholder="Enter your email"
                                    className="py-3 px-3 w-full border-2 bg-white text-black rounded-lg border-none  focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                                />
                                <button className='bg-sky-500 w-full py-2 px-3 rounded-md cursor-pointer mt-4 hover:bg-sky-600 transition-transform duration-500 hover:-translate-y-2' >
                                    Subscribs
                                </button>
                            </div>
                            <div className='text-center mt-4 text-gray-500' >
                                {CONTENTICON?.map((content, index) => (
                                    <div key={index} className='flex items-baseline gap-2 space-y-3'  >
                                        <p className='mt-1' >{content?.icon}</p>
                                        <a href={content?.path}>
                                            {content?.label}
                                        </a>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    {/* Bottom Copyright */}
                    <div className='flex justify-between items-center' >
                        <p className=" text-gray-400 py-5 text-sm hidden sm:block">
                            &copy;  2024 E-Commerce. All rights reserved.
                        </p>
                        <div className='flex items-center gap-3 ' >
                            {TERMS?.map((iten, index) => (
                                <div key={index} className='text-gray-400' >
                                    <a href={iten.path}
                                        className="hover:text-sky-600"
                                    >
                                        {iten?.label}
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </footer>



        </>
    )
}

export default Footer