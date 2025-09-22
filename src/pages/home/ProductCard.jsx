// import React from 'react'
// import ProductDeatils from './ProductDeatils'
// const ProductCard = () => {
//     return (
//         <>
//             <div>
//                 <div className='text-center ' >
//                     <div className='text-4xl mb-3'>
//                         <span className='text-black mr-2'>Featured</span>
//                         <span className='bg-gradient-to-l from-[#1E40AF] to-[#7F1D1D]  font-bold bg-clip-text text-transparent inline-block  cursor-pointer'>Products</span>
//                     </div>
//                     <p className='text-2xl text-gray-500'>Discover our handpicked selection of premium products designed for the modern lifestyle</p>
//                     <ProductDeatils />
//                 </div>

//             </div>
//         </>
//     )
// }

// export default ProductCard
import React from "react";
import ProductDetails from "./ProductDeatils"

const ProductCard = () => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
            <ProductDetails
                image="https://via.placeholder.com/300"
                title="Smart Watch"
                rating={4}
                reviews={120}
                price={199}
                salePrice={149}
                isSale={true}
            />
            <ProductDetails
                image="https://via.placeholder.com/300"
                title="Luxury Glasses"
                rating={5}
                reviews={75}
                price={99}
                isNew={true}
            />
            <ProductDetails
                image="https://via.placeholder.com/300"
                title="iPhone 14 Pro"
                rating={5}
                reviews={200}
                price={999}
                salePrice={899}
                isSale={true}
                isNew={true}
            />
        </div>
    );
};

export default ProductCard;
