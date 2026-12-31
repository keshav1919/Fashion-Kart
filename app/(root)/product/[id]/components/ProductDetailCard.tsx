"use client"

import CurvedLoop from "@/components/CurvedLoop";
import { products } from "@/data/product";
import WishlistButton from "@/shared/components/wishlistHeart";
import Image from "next/image";

const ProductDetailsCard = () => { 

    // const asdf = useRouter

    const selecteddata = products[3]
    const sizes = ["XS", "S", "M", "L", "XL"];
    const perks = ["Secure checkout", "Easy returns", "Quality essentials"];

    return (
        <div  className="section bg-primary">
            <div className="container">
                <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
                    <div className="relative aspect-4/5 bg-white overflow-hidden">
                        <Image src={selecteddata.thumbnale} alt={selecteddata.title} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-contain object-center" />
                    </div>

                    <div className="md:pt-8">
                        <span className="text-p-orange text-[10px] tracking-[2px] font-bold">
                            {selecteddata.badge} / {selecteddata.catogary}
                        </span>

                        <h1 className="font-playfair text-3xl sm:text-4xl text-primary-black mt-4">
                            {selecteddata.title}
                        </h1>

                        <div className="mt-5 flex items-center gap-3">
                            <span className="text-xl font-bold text-primary-black">
                                ₹{selecteddata.sellPrice}
                            </span>
                            <span className="text-sm text-secondary line-through">
                                ₹{selecteddata.orignalPrice}
                            </span>
                            <span className="text-xs text-off-green">
                                {selecteddata.discount}% OFF
                            </span>
                        </div>

                        <p className="text-xs text-secondary leading-7 mt-6">
                            {selecteddata.desc}
                        </p>

                        <h3 className="text-xs font-bold text-primary-black mt-8 mb-3">
                            SELECT SIZE
                        </h3>

                        <div className="flex gap-2">
                            {sizes.map((size) => (
                                <button key={size} type="button" className={`w-11 h-10 border text-xs cursor-pointer ${size === "M" ? "bg-primary-black text-background border-primary-black" : "border-catogary-border text-primary-black"}`}>
                                    {size}
                                </button>
                            ))}
                        </div>

                        <h3 className="text-xs font-bold text-primary-black mt-8 mb-3">
                            QUANTITY
                        </h3>

                        <div className="flex items-center border border-catogary-border w-fit text-primary-black">
                            <button type="button" aria-label="Decrease quantity" className="size-10 cursor-pointer">
                                −
                            </button>
                            <span className="w-8 text-center text-xs">1</span>
                            <button type="button" aria-label="Increase quantity" className="size-10 cursor-pointer">
                                +
                            </button>
                        </div>

                        <div  className="flex gap-3 mt-8">
                            <button type="button" className="flex-1 py-4 text-xs font-bold bg-primary-black text-background hover:bg-p-orange hover:text-white transition-colors cursor-pointer">
                                ADD TO BAG
                            </button>

                            <button type="button" aria-label="Add to wishlist" className="border border-catogary-border p-2 text-primary-black hover:text-p-orange transition-colors cursor-pointer">
                                <WishlistButton />
                            </button>
                        </div>
                        <CurvedLoop marqueeText="dfjkasjhdjakjfdhjkal"  />

                        <ul className="border-t border-catogary-border mt-8 pt-5 space-y-3 text-[11px] text-secondary">
                            {perks.map((perk) => (
                                <li key={perk}>✓ {perk}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsCard;

