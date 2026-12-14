
'use client'
import { motion } from "motion/react";
import CatogaryCard from "./catogarycard";


const Category = () => {

    const categoryData = [
        {
            id: 1,
            title: "Women",
            keyPoint: "Dresses · Tops · Denim · Sweaters",
            image: "/img/Women.png"
        },
        {
            id: 2,
            title: "Men",
            keyPoint: "Jackets · Shirts · Jeans · Cargos",
            image: "/img/Men.png"
        },
        {
            id: 3,
            title: "Kids",
            keyPoint: "Clothing Sets · Dresses · Footwear",
            image: "/img/Kids.png"
        },
        {
            id: 4,
            title: "Footwear",
            keyPoint: "Sneakers · Moccasins · Heeled Sandals",
            image: "/img/Footwear.png"
        }
    ];
    return (
        <div className="section bg-section-bg">
            <div className="container">
                <div className="flex flex-col gap-8">
                    {/* head  */}
                    <div className="flex justify-between w-full">
                        <div className="">
                            <p className="text-[10px] text-p-orange font-bold tracking-[3px]">EXPLORE BY STYLE</p>
                            <h3 className="font-playfair text-2xl sm:text-4xl mt-2 sm:mt-6">Shop by category</h3>
                        </div>

                        <div className="flex self-end text-p-orange text-xs font-bold border-b-2 border-p-orange">
                            VIEW ALL →
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-4 grid-cols-2 gap-2 sm:gap-5 w-full">


                        {
                            categoryData.map((item, index) => (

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
                                    <CatogaryCard key={index} category={item} />
                                </motion.div>
                            ))
                        }
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Category
