import React, { useContext, useRef, useState } from "react";
import { CiHeart } from "react-icons/ci";
import { AiFillHeart } from "react-icons/ai";
import { AiFillStar } from "react-icons/ai";
import { Toast } from 'primereact/toast';
import { WishlistContext } from "../../context/WishlistContext";
const ProductDeatils = ({


    product,
    showRating = true,
    showReviews = true,
    showprice = true,
    showSaleprice = true,
    showNew = true,
    showSale = true,

}) => {
    const toast = useRef(null)
    const { addToWishlist, removeFromWishlist, isInWishlist } = useContext(WishlistContext);
    const isLiked = isInWishlist(product.id);
    const toggleWishlist = () => {
        if (isLiked) {
            removeFromWishlist(product.id);
            toast.current.show({
                severity: "info",
                summary: "Removed",
                detail: "Removed from wishlist",
                life: 3000,
            });
        } else {
            addToWishlist(product);
            toast.current.show({
                severity: "success",
                summary: "Added",
                detail: "Added to wishlist",
                life: 3000,
            });
        }
    };
    return (
        <>
            <Toast ref={toast} position="top-right" />
            <div className="relative  bg-white  py-2.5 px-2.5 group cursor-pointer rounded-lg  transition-all duration-300 hover:shadow-xl/30 shadow-blue-500 hover:-translate-y-7" >

                <div className="absolute top-10 left-3 flex gap-2">
                    {product?.showNew && (
                        <span className="bg-blue-500 text-white rounded-full px-2 text-xs">New</span>
                    )}
                    {product?.showSale && (
                        <span className="bg-[#7F1D1D] text-white rounded-full px-2 text-xs">Sale</span>
                    )}
                </div>
                {/* image */}
                <div className="w-full max-w-[400px] aspect-square"  >
                    <img src={product?.img} alt={product?.title} className="object-cover  w-full h-full transform transition-transform duration-500 " />
                    <div onClick={toggleWishlist} >
                        {isLiked ? (
                            <AiFillHeart className="absolute top-10 right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-red-600  text-2xl  " />

                        ) : (
                            <CiHeart className=" absolute top-10 right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-2xl  text-blue-500" />
                        )}
                    </div>
                </div>
                {/* titile & description */}
                <div className="space-y-2 mt-3" >
                    <h1 className="font-semibold text-lg" >{product?.title}</h1>
                    <p className="text-[#0F172A] text-lg font-medium group-hover:text-[#1E40AF] transition duration-300">
                        {product.description}
                    </p>
                    {/* show rating & reviews */}
                    {/* Rating */}
                    <div className="flex items-center gap-5" >
                        {showRating && (
                            <div className="flex items-center ">
                                {Array.from({ length: 5 }, (_, index) => (
                                    <AiFillStar
                                        key={index}
                                        className={index < product?.rating ? "text-yellow-400" : "text-gray-300"}
                                    />
                                ))}

                            </div>
                        )}
                        {showReviews && (
                            <span className="text-gray-500 text-sm ml-1">({product?.reviews})</span>
                        )}
                    </div>
                    {/* Price & salePrice */}
                    {showprice && (
                        <div className="flex items-center gap-5 " >
                            {product?.salePrice && showSaleprice ? (
                                <>
                                    <span className="text-red-500 text-xl" >{product?.salePrice}</span>
                                    <span className="line-through text-gray-500" >{product?.price}</span>
                                </>
                            ) : (
                                <span className="text-blue-500 text-xl" >{product?.price}</span>
                            )}
                        </div>
                    )}
                </div>

            </div>

        </>
    )
}
export default ProductDeatils;
