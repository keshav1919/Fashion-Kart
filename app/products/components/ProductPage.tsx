'use client'

import { products } from "@/data/product"
import Productcard from "@/shared/components/productcard";
import { motion } from "motion/react";

const ProductPage = () => {
    return (
        <div>
            <div className="section bg-primary">
                <div className="container">
                    <div className="">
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

export default ProductPage
