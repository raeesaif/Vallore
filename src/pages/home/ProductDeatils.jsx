import React from "react";
import { AiFillStar } from "react-icons/ai";
import { FaHeart, FaShoppingCart } from "react-icons/fa";

const ProductDetails = ({
    image,
    title,
    rating,
    reviews,
    price,
    salePrice,
    isNew = false,
    isSale = false,
}) => {
    return (
        <div className="relative group bg-white rounded-lg shadow-md overflow-hidden transition hover:shadow-lg">
            {/* Labels */}
            {(isNew || isSale) && (
                <div className="absolute top-3 left-3 flex gap-2">
                    {isNew && (
                        <span className="bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
                            New
                        </span>
                    )}
                    {isSale && (
                        <span className="bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded">
                            Sale
                        </span>
                    )}
                </div>
            )}

            {/* Product Image */}
            <div className="relative">
                <img src={image} alt={title} className="w-full h-56 object-cover" />

                {/* Hover Icons */}
                <div className="absolute inset-0 bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition flex justify-center items-center gap-4">
                    <button className="bg-white p-3 rounded-full shadow hover:bg-gray-200">
                        <FaHeart className="text-red-500" />
                    </button>
                    <button className="bg-white p-3 rounded-full shadow hover:bg-gray-200">
                        <FaShoppingCart className="text-green-600" />
                    </button>
                </div>
            </div>

            {/* Product Info */}
            <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">{title}</h3>

                {/* Rating */}
                <div className="flex items-center gap-1 text-yellow-500 text-sm mt-1">
                    {Array.from({ length: 5 }, (_, i) => (
                        <AiFillStar
                            key={i}
                            className={i < rating ? "text-yellow-500" : "text-gray-300"}
                        />
                    ))}
                    <span className="text-gray-600 text-sm">({reviews})</span>
                </div>

                {/* Price */}
                <div className="mt-2 flex items-center gap-3">
                    {salePrice ? (
                        <>
                            <span className="text-red-600 font-bold text-lg">
                                ${salePrice}
                            </span>
                            <span className="line-through text-gray-400">${price}</span>
                        </>
                    ) : (
                        <span className="text-gray-900 font-bold text-lg">${price}</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
