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






// const TabsSkeleton = () => {
//     return (
//         <div className="w-full min-h-[500px] bg-[#080808] border border-[#262626] rounded-[32px] flex items-center justify-center p-6">

//             <div className="w-full max-w-[800px] space-y-4 animate-pulse">

//                 {/* Tabs Skeleton */}
//                 <div className="flex gap-3 bg-[#242424] rounded-2xl p-2 w-fit">
//                     <div className="h-11 w-28 rounded-xl bg-[#454545]" />
//                     <div className="h-11 w-24 rounded-xl bg-[#383838]" />
//                     <div className="h-11 w-24 rounded-xl bg-[#383838]" />
//                     <div className="h-11 w-28 rounded-xl bg-[#383838]" />
//                 </div>

//                 {/* Content Skeleton */}
//                 <div className="bg-[#171717] border border-[#292929] rounded-[28px] p-8 space-y-6">

//                     <div className="h-8 w-40 bg-[#383838] rounded-lg" />

//                     <div className="space-y-3">
//                         <div className="h-5 w-full bg-[#383838] rounded-md" />
//                         <div className="h-5 w-[85%] bg-[#383838] rounded-md" />
//                     </div>

//                     <div className="space-y-3 pt-3">
//                         <div className="h-5 w-[75%] bg-[#383838] rounded-md" />
//                         <div className="h-5 w-[45%] bg-[#383838] rounded-md" />
//                     </div>

//                 </div>
//             </div>
//         </div>
//     );
// };

// export default TabsSkeleton;
