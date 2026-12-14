"use client"

import Productcard from "./productcard"
import WishlistButton from "./wishlistHeart"
import { motion } from "motion/react";


const Trending = () => {

    const products = [
        {
            catogary: "Women / Clothing",
            title: "Women's Printed Maxi Dress",
            orignalPrice: 1899,
            sellPrice: 499,
            discount: 74,
            thumbnale: "/img/products/Women's Printed Maxi Dress.png",
            badge: "TRENDING",
        },
        {
            catogary: "Women / Clothing",
            title: "Modestouze Women's Floral Printed Maxi Dress",
            orignalPrice: 1999,
            sellPrice: 612,
            discount: 69,
            thumbnale: "/img/products/Modestouze Women's Floral Printed Maxi Dress.png",
            badge: "BESTSELLER",
        },
        {
            catogary: "Men / Clothing",
            title: "Personalised Custom Printed Pullover Hoodie",
            orignalPrice: 3000,
            sellPrice: 749,
            discount: 75,
            thumbnale: "/img/products/Personalised Custom Printed Pullover Hoodie.png",
            badge: "NEW",
        },
        {
            catogary: "Women / Clothing",
            title: "KZULLY Women's Western Ethnic Maxi Dress",
            orignalPrice: 1999,
            sellPrice: 389,
            discount: 81,
            thumbnale: "/img/products/KZULLY Women's Western Ethnic Maxi Dress.png",
            badge: "TRENDING",
        },
        {
            catogary: "Men / Clothing",
            title: "Urbano Fashion Men's Oversized Hooded Sweatshirt",
            orignalPrice: 1599,
            sellPrice: 691,
            discount: 57,
            thumbnale: "/img/products/Urbano Fashion Men's Oversized Hooded Sweatshirt.png",
            badge: "BESTSELLER",
        },
        {
            catogary: "Men / Footwear",
            title: "Mochi Men's Leather Formal Moccasins",
            orignalPrice: 2990,
            sellPrice: 1465,
            discount: 51,
            thumbnale: "/img/products/Mochi Men's Leather Formal Moccasins.png",
            badge: "PREMIUM",
        },
        {
            catogary: "Men / Footwear",
            title: "Liberty LEAP7X ACTIVE-606 Football Shoes",
            orignalPrice: 3499,
            sellPrice: 1502,
            discount: 57,
            thumbnale: "/img/products/Liberty LEAP7X ACTIVE-606 Football Shoes.png",
            badge: "POPULAR",
        },
        {
            catogary: "Kids / Clothing",
            title: "Girls' Cotton Blend Dungaree Set",
            orignalPrice: 1999,
            sellPrice: 398,
            discount: 80,
            thumbnale: "/img/products/Girls' Cotton Blend Dungaree Set.png",
            badge: "VALUE PICK",
        },
    ]
    console.log(products.length)
    return (
        <div>
            <div className="section bg-section-bg">
                <div className="container">
                    <div className="flex flex-col gap-8">
                        {/* head  */}
                        <div className="flex justify-between w-full">
                            <div className="">
                                <p className="text-[10px] text-p-orange font-bold tracking-[3px]">HANDPICKED FOR YOU</p>
                                <h3 className="font-playfair text-2xl sm:text-4xl mt-2 sm:mt-6">Trending right now</h3>
                            </div>

                            <div className="flex self-end text-p-orange text-xs font-bold border-b-2 border-p-orange">
                                VIEW ALL →
                            </div>
                        </div>

                        <div className="grid lg:grid-cols-4  sm:grid-cols-3 grid-cols-2 gap-2 xs:gap-5 w-full">


                            {
                                products.map((product, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{
                                            opacity: 0,
                                            y: 45,
                                        }}
                                        whileInView={{
                                            opacity: 1,
                                            y: 0,
                                        }}
                                        viewport={{
                                            once: true,
                                            amount: 0.15,
                                        }}
                                        transition={{
                                            duration: 0.6,
                                            delay: (index % 4) * 0.12,
                                            ease: "easeOut",
                                        }}
                                    >

                                        <Productcard product={product} />

                                    </motion.div>
                                ))
                            }

                            {/* <div className="aspect-square w-fit center bg-white shadow-2xs rounded-full px-px "><WishlistButton /></div> */}


                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Trending
