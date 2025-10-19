// import React from 'react'
// import Navbar from '../../components/Navbar'
// import { AiFillHeart } from "react-icons/ai";
// import { useContext } from 'react';
// import { WishlistContext } from '../../context/WishlistContext';
// const WishList = () => {
//     const { wishlist, removeFromWishlist } = useContext(WishlistContext);
//     return (
//         <>
//             <div>
//                 <Navbar />
//             </div>
//             <div className='container mx-auto mt-28' >
//                 <div className='flex items-center gap-3  ' >
//                     <p className="w-12 h-12 flex items-center justify-center bg-gradient-to-r from-[#4664c4] to-[#9e4444] rounded-full text-white font-semibold cursor-pointer     ">
//                         <AiFillHeart className='text-3xl  text-white' />
//                     </p>
//                     <h1 className='text-[#0F172A] text-3xl font-bold ' >My Wishlist</h1>
//                 </div>
//                 <div className='mt-10 ' >
//                     {wishlist.length === 0 ? (
//                         <p className="text-gray-500 text-center">No items in your wishlist yet.</p>
//                     ) : (
//                         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//                             {wishlist.map((item) => (
//                                 <div
//                                     key={item.id}
//                                     className="flex  p-4 border rounded-lg shadow hover:shadow-lg transition cursor-pointer"
//                                 >
//                                     <div className='bg-gray-400 border gap-3  ' >
//                                         <img src={item.img} alt={item.title} className="rounded-md mb-3 gap-3 " />
//                                     </div>
//                                     <div className='gap-3' >
//                                         <h3 className="font-semibold text-lg">{item.title}</h3>
//                                         <p className="text-gray-600 mb-2">{item.description}</p>

//                                     </div>
//                                     <button
//                                         onClick={() => removeFromWishlist(item.id)}
//                                         className="bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600 cursor-pointer w-full"
//                                     >
//                                         Remove
//                                     </button>
//                                 </div>

//                             ))}

//                         </div>
//                     )}
//                 </div>

//             </div>
//         </>
//     )
// }

// export default WishList/ import React from 'react'
import React, { useContext } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { WishlistContext } from "../../context/WishlistContext";
import { AiFillHeart } from "react-icons/ai";
import { ShoppingCart, Trash2, Heart } from "lucide-react";
import { useNavigate } from "react-router";
import {
    Card,
    CardContent,
    Button,
    Typography,
    Stack
} from "@mui/material";

const Wishlist = () => {
    const { wishlist, removeFromWishlist } = useContext(WishlistContext);
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="container mx-auto py-12 px-4">
                {/* Page Header */}
                <div className=" mt-20  mb-12">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12  bg-gradient-to-r from-[#4664c4] to-[#9e4444] rounded-full flex items-center justify-center">
                            <AiFillHeart className="h-6 w-6 text-white fill-white" />
                        </div>
                        <h1 className="text-4xl font-bold">My Wishlist</h1>
                    </div>
                    <p className="text-gray-600 text-lg">
                        {wishlist.length} items saved for later
                    </p>
                </div>

                {/* Wishlist Items */}
                {wishlist.length > 0 ? (
                    <div className="space-y-6">
                        {wishlist.map((item) => (
                            <Card
                                key={item.id}
                                className="shadow-lg rounded-xl"
                                sx={{ overflow: "hidden" }}
                            >
                                <CardContent className="p-0">
                                    <div className="grid md:grid-cols-[200px_1fr] gap-6 p-6">
                                        {/* Product Image */}
                                        <div className="relative overflow-hidden rounded-lg">
                                            <img
                                                src={item.img}
                                                alt={item.title}
                                                className="w-full h-48 md:h-full object-cover"
                                            />
                                        </div>

                                        {/* Product Info */}
                                        <div className="flex flex-col justify-between">
                                            <div className="space-y-3">
                                                <Typography
                                                    variant="h5"
                                                    className="font-semibold hover:text-pink-600 transition-colors"
                                                >
                                                    {item.title}
                                                </Typography>
                                                <div className="flex items-center gap-3">
                                                    <Typography
                                                        variant="h6"
                                                        className="font-bold text-pink-600"
                                                    >
                                                        ${item.price}
                                                    </Typography>
                                                </div>
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="flex gap-3 mt-6">
                                                <Button
                                                    variant="contained"
                                                    color="primary"
                                                    startIcon={<ShoppingCart size={18} />}
                                                    fullWidth
                                                >
                                                    Add to Cart
                                                </Button>
                                                <Button
                                                    variant="outlined"
                                                    color="error"
                                                    startIcon={<Trash2 size={18} />}
                                                    onClick={() => removeFromWishlist(item.id)}
                                                >
                                                    Remove
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card className="p-12 text-center shadow-md">
                        <CardContent>
                            <Stack spacing={3} alignItems="center">
                                <Heart className="h-16 w-16 text-gray-400" />
                                <Typography variant="h5" className="font-semibold">
                                    Your wishlist is empty
                                </Typography>
                                <Typography variant="body1" className="text-gray-600">
                                    Start adding products you love to your wishlist
                                </Typography>
                                <Button
                                    variant="contained"
                                    size="large"
                                    sx={{
                                        textTransform: "none",
                                        background: "linear-gradient(to right, #4664c4, #9e4444)",
                                        "&:hover": {
                                            background: "linear-gradient(to right, #3b55aa, #8b3c3c)",
                                        },
                                    }}
                                    onClick={() => navigate("/")}
                                >
                                    Start Shopping
                                </Button>
                            </Stack>
                        </CardContent>
                    </Card>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default Wishlist;
