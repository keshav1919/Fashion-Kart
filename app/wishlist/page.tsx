'use client'

import Footer from "@/shared/components/footer"
import Header from "@/shared/components/header"
import Productcard from "@/shared/components/productcard"
import { motion } from "motion/react";

const page = () => {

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
    ]
    return (
        <div>
            <Header />
            <section>
                <div className="section bg-section-bg">
                    <div className="container">
                        <div className="flex flex-col gap-8">
                            {/* head  */}
                            <div className="flex justify-between w-full">
                                <div className="">
                                    <p className="text-[10px] text-p-orange font-bold tracking-[3px]">SAVED FOR LATER</p>
                                    <h3 className="font-playfair text-2xl sm:text-4xl mt-2 sm:mt-6">Your wishlist</h3>
                                </div>

                              
                            </div>

                            <div className="grid lg:grid-cols-4  sm:grid-cols-3 grid-cols-2 gap-2 xs:gap-5 w-full">


                                {
                                    products.map((product , index) => (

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
            </section>

            <Footer/>

        </div>
    )
}

export default page
