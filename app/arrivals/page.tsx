'use client'

import Footer from "@/shared/components/footer";
import Header from "@/shared/components/header"
import Productcard from "@/shared/components/productcard";
import SortDropdown from "@/shared/components/ShortDropDown";
import Link from "next/link";
import { useState } from "react";

const page = () => {

  const dataCategories = ["All", "Women", "Men", "Kids", "Footwear", "Accessories"];

  const [open, setOpen] = useState("recommended")

  const products = [
    {
      id: 1,
      catogary: "Men / Clothing",
      title: "Personalised Custom Printed Pullover Hoodie",
      orignalPrice: 3000,
      sellPrice: 749,
      discount: 75,
      thumbnale: "/img/products/hodieblue.png",
      badge: "NEW",
    },
    {
      id: 2,
      catogary: "Women / Clothing",
      title: "Fyre Rose Women's Floral A-Line Summer Dress",
      orignalPrice: 999,
      sellPrice: 519,
      discount: 48,
      thumbnale: "/img/products/window-dress.png",
      badge: "NEW",
    },
    {
      id: 3,
      catogary: "Women / Clothing",
      title: "30 LOOKS Women's Black Mock-Neck Ribbed Top",
      orignalPrice: 1076,
      sellPrice: 807,
      discount: 25,
      thumbnale: "/img/products/black-sweter-female.png",
      badge: "NEW",
    },
    {
      id: 4,
      catogary: "Men / Clothing",
      title: "MUFTI Men's Slim Fit Mid-Wash Denim Jeans",
      orignalPrice: 3299,
      sellPrice: 1485,
      discount: 55,
      thumbnale: "/img/products/blue-gens.png",
      badge: "NEW",
    },
    {
      id: 5,
      catogary: "Kids / Clothing",
      title: "Googo Gaaga Boys Striped Breathable Clothing Set",
      orignalPrice: 3000,
      sellPrice: 690,
      discount: 77,
      thumbnale: "/img/products/back-white-sweter.png",
      badge: "NEW",
    },
    {
      id: 6,
      catogary: "Kids / Clothing",
      title: "MAX Boys White Printed Cotton T-Shirt",
      orignalPrice: 549,
      sellPrice: 467,
      discount: 15,
      thumbnale: "/img/products/white-tshirt.png",
      badge: "NEW",
    },
    {
      id: 7,
      catogary: "Men / Footwear",
      title: "Liberty Leap7X ACTIVE-606 Football Shoes",
      orignalPrice: 3799,
      sellPrice: 1614,
      discount: 58,
      thumbnale: "/img/products/football-shoose.png",
      badge: "NEW",
    },
    {
      id: 8,
      catogary: "Women / Footwear",
      title: "Baljaru Women's Slingback Mary Jane Heeled Sandals",
      orignalPrice: 1695,
      sellPrice: 1187,
      discount: 30,
      thumbnale: "/img/products/women-ceram-hells.png",
      badge: "NEW",
    },
  ];

  return (
    <div>

      <Header />
      <div className="section bg-primary">
        <div className="container">
          <div className=" flex-col flex gap-8">
            {/* head  */}
            <div className="flex justify-between w-full  flex-col gap-5">
              <div className="">
                <p className="text-[10px] text-p-orange font-bold tracking-[3px]">THE COLLECTION</p>
                <h3 className="font-playfair text-2xl sm:text-4xl mt-2 sm:mt-6">New arrivals</h3>
                <span className="text-secondary text-sm mt-3">Explore our latest fashion and everyday essentials.</span>
              </div>
              <div className=" ">
                <ul className="flex gap-2 text-secondary flex-wrap">
                  {
                    dataCategories.map((data, index) => (
                      <li key={index + `categorydata`} className="text-xs sm:text-sm py-2 px-3 border-2 border-catogary-border hover:bg-primary-black hover:text-background duration-250 cursor-pointer">{data}</li>
                    ))
                  }
                </ul>
              </div>
            </div>
            {/* body  */}
            <div className="flex flex-col gap-6">
              <div className=" flex items-center justify-between">
                <span className="text-secondary text-xs">Showing 8 products</span>
                <SortDropdown value={open} onChange={setOpen} />
              </div>
              <div className="grid lg:grid-cols-4  sm:grid-cols-3 grid-cols-2 gap-2 xs:gap-5 w-full">
                {
                  products.map((product, index) => (
                    <Link href={`/product/${product.id}`}>
                      <Productcard key={index} product={product} />
                    </Link>
                  ))
                }
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default page
