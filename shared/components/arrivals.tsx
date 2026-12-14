'use client'

import Productcard from "./productcard"
import { motion } from "motion/react";

const Arrivals = () => {

      const products = [
     {
    catogary: "Men / Clothing",
    title: "Personalised Custom Printed Pullover Hoodie",
    orignalPrice: 3000,
    sellPrice: 749,
    discount: 75,
    thumbnale: "/img/products/hodieblue.png",
    badge: "NEW",
  },
  {
    catogary: "Women / Clothing",
    title: "Fyre Rose Women's Floral A-Line Summer Dress",
    orignalPrice: 999,
    sellPrice: 519,
    discount: 48,
    thumbnale: "/img/products/window-dress.png",
    badge: "NEW",
  },
  {
    catogary: "Women / Clothing",
    title: "30 LOOKS Women's Black Mock-Neck Ribbed Top",
    orignalPrice: 1076,
    sellPrice: 807,
    discount: 25,
    thumbnale: "/img/products/black-sweter-female.png",
    badge: "NEW",
  },
  {
    catogary: "Men / Clothing",
    title: "MUFTI Men's Slim Fit Mid-Wash Denim Jeans",
    orignalPrice: 3299,
    sellPrice: 1485,
    discount: 55,
    thumbnale: "/img/products/blue-gens.png",
    badge: "NEW",
  },
  {
    catogary: "Kids / Clothing",
    title: "Googo Gaaga Boys Striped Breathable Clothing Set",
    orignalPrice: 3000,
    sellPrice: 690,
    discount: 77,
    thumbnale: "/img/products/back-white-sweter.png",
    badge: "NEW",
  },
  {
    catogary: "Kids / Clothing",
    title: "MAX Boys White Printed Cotton T-Shirt",
    orignalPrice: 549,
    sellPrice: 467,
    discount: 15,
    thumbnale: "/img/products/white-tshirt.png",
    badge: "NEW",
  },
  {
    catogary: "Men / Footwear",
    title: "Liberty Leap7X ACTIVE-606 Football Shoes",
    orignalPrice: 3799,
    sellPrice: 1614,
    discount: 58,
    thumbnale: "/img/products/football-shoose.png",
    badge: "NEW",
  },
  {
    catogary: "Women / Footwear",
    title: "Baljaru Women's Slingback Mary Jane Heeled Sandals",
    orignalPrice: 1695,
    sellPrice: 1187,
    discount: 30,
    thumbnale: "/img/products/women-ceram-hells.png",
    badge: "NEW",
  },
    ]
  return (
    <div>
      <div className="section bg-section-bg">
                <div className="container">
                    <div className="flex flex-col gap-8">
                        {/* head  */}
                        <div className="flex justify-between w-full">
                            <div className="">
                                <p className="text-[10px] text-p-orange font-bold tracking-[3px]">JUST LANDED</p>
                                <h3 className="font-playfair text-2xl sm:text-4xl mt-2 sm:mt-6">New arrivals</h3>
                            </div>

                            <div className="flex self-end text-p-orange text-xs font-bold border-b-2 border-p-orange">
                                VIEW ALL →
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
                                    <Productcard key={index} product={product} />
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

export default Arrivals


// import Productcard from "./productcard"
// import WishlistButton from "./wishlistHeart"


// const Trending = () => {

  
//     return (
//         <div>
            
//         </div>
//     )
// }

// export default Trending
