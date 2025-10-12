import React from 'react';
import ProductDetail from './ProductDeatils';
import Bag from "../../assets/bag.jpg";
import Headphone from "../../assets/headphone.jpg";
import Phone from "../../assets/phonepic.png"
import Watch from "../../assets/watch.jpg";

const PRODUCTS = [
    {
        id: 1,
        img: Headphone,
        title: "Audio",
        description: "Premium Wireless Headphones",
        rating: 4,
        reviews: 124,
        price: 399,
        salePrice: 299,
        showNew: true,
        showSale: true,
    },
    {
        id: 2,
        img: Watch,
        title: "Wearables",
        description: "Luxury Titanium Smartwatch",
        rating: 4,
        reviews: 89,
        price: 599,
        showNew: true,
    },
    {
        id: 3,
        img: Phone,
        title: "Mobile",
        description: "Premium Smartphone Pro",
        rating: 4,
        reviews: 256,
        price: 999,
        salePrice: 899,
        showSale: true,
    },
    {
        id: 4,
        img: Bag,
        title: "Accessories",
        description: "Designer Leather Backpack",
        rating: 4,
        reviews: 78,
        price: 249,
        showSale: true,
    },
    {
        id: 5,
        img: Bag,
        title: "Accessories",
        description: "Designer Leather Backpack",
        rating: 4,
        reviews: 78,
        price: 249,
        showSale: true,
    },
];

const ProductCard = ({
    showTitle = true,
    showRating = true,
    showReviews = true,
    showprice = true,
    showSaleprice = true,
    showNew = true,
    showSale = true,
    className = "w-full sm:w-[48%] xl:w-[32%]",
}) => {
    return (
        <>
            <div className="container mx-auto px-4">
                {showTitle && (
                    <>
                        <div className="text-center">
                            <div className='flex justify-center mb-1'>
                                <h1 className="text-[30px] font-bold text-black mr-2  ">
                                    Featured
                                </h1>
                                <span className="bg-gradient-to-r from-[#4664c4] to-[#9e4444] bg-clip-text text-transparent text-[30px] font-bold">
                                    Products
                                </span>
                            </div>
                            <div className='mb-12 text-xl text-gray-500' >
                                <p>Discover our handpicked selection of premium products designed for the modern lifestyle</p>
                            </div>
                        </div>

                    </>
                )}

                <div className="flex flex-wrap justify-center gap-6">
                    {PRODUCTS.map((product) => (
                        <div key={product.id} className={className}>
                            <ProductDetail
                                product={product}
                                showRating={showRating}
                                showReviews={showReviews}
                                showPrice={showprice}
                                showSalePrice={showSaleprice}
                                showNew={showNew}
                                showSale={showSale}
                            />
                        </div>
                    ))}
                </div>
            </div>
            <div className='text-center mt-10' >
                <button className="bg-gradient-to-r from-[#4664c4] to-[#9e4444] py-3 px-6 rounded-md text-white font-semibold cursor-pointer hover:opacity-90 transition">
                    Load More Products
                </button>
            </div>
        </>
    );
};

export default ProductCard;
