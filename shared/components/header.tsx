'use client'

import { Heart, Menu, Moon, Search, ShoppingCart, Star, Sun, UserRound } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useState } from "react";
import Link from "next/link";

const Header = () => {
    const { theme, toggleTheme } = useTheme()

    const [menu, setMenu] = useState<boolean>(false)
    return (
        <>
            <header className="sticky top-0 z-40 bg-background shadow-1                     xl">
                {
                    menu && (


                        <ul className="flex border-b bg-background  right-0 px-4  border-gray-300 w-full font-medium flex-col py-4 text-sm text-secondary absolute top-full gap-4 duration-300 ">
                            <li className="hover:text-p-orange duration-250"><Link href="/">Home</Link ></li>
                            <li className="hover:text-p-orange duration-250"><Link href="">Women</Link ></li>
                            <li className="hover:text-p-orange duration-250"><Link href="">Men</Link ></li>
                            <li className="hover:text-p-orange duration-250"><Link href="">Kids</Link ></li>
                            <li className="hover:text-p-orange duration-250"><Link href="">Categories</Link ></li>
                            <li className="hover:text-p-orange duration-250"><Link href="">Shop All</Link ></li>
                        </ul>
                    )
                }
                <div className="container ">
                    {/* header  */}
                    <div className="font-dm-sans">
                        {/* main header  */}
                        <div className="flex w-full justify-between items-center py-4.5 px-2 gap-3 relative border-b border-gray-300">

                            {/* logo  */}
                            <div className="text-2xl flex items-center gap-3 font-extrabold text-primary-black text-nowrap">
                                <menu className="flex sm:hidden">
                                    <Menu onClick={() => setMenu(!menu)} size={20} className="text-primary-black" />


                                </menu>
                                <Link href="/">
                                    Fastion <span className="text-p-orange">Kart</span></Link>
                            </div>
                            <ul className="hidden max-w-95 w-full lg:flex justify-between items-center text-primary-black font-semibold text-xs ">
                                <li className="hover:text-p-orange duration-250"><Link href="/">Home</Link ></li>
                                <li className="hover:text-p-orange duration-250"><Link href="">Women</Link ></li>
                                <li className="hover:text-p-orange duration-250"><Link href="">Men</Link ></li>
                                <li className="hover:text-p-orange duration-250"><Link href="">Kids</Link ></li>
                                <li className="hover:text-p-orange duration-250"><Link href="">Categories</Link ></li>
                                <li className="hover:text-p-orange duration-250"><Link href="">Shop All</Link ></li>
                            </ul>

                            <div className="lg:max-w-88   flex justify-between items-center gap-3 py-0.5">
                                <div className="bg-input-bg px-3 py-2 w-full rounded-xs   hidden sm:flex gap-2 items-center">
                                    <Search size={20} className="text-secondary" />
                                    <input type="text" placeholder="Search Products..." className="w-full outline-none placeholder:text-input-placeholder text-secondary placeholder:text-xs" />
                                </div>
                                <div className="flex justify-between items-center gap-4 sm:gap-3 py-0.5">
                                    <button className="rounded-full cursor-pointer border border-input-bg p-1" onClick={toggleTheme}>

                                        {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}

                                    </button>

                                    <div className="relative cursor-pointer">
                                        <Link href="/wishlist">
                                            <Heart size={15} />
                                            <div className="absolute size-4 rounded-full bg-p-orange center text-white text-[9px] -top-3 -right-3">0</div>
                                        </Link>
                                    </div>
                                    <div className="relative cursor-pointer">
                                        <Link href="/cart">
                                            <ShoppingCart size={15} />
                                            <div className="absolute size-4 rounded-full bg-p-orange center text-white text-[9px] -top-3 -right-3">0</div>
                                        </Link>
                                    </div>
                                    <div className="cursor-pointer">
                                        <Link href="/profile">
                                            <UserRound size={15} />
                                        </Link>

                                    </div>
                                </div>

                            </div>
                        </div>
                        <div className="mx-auto md:flex hidden  justify-center ">
                            <ul className="flex text-nowrap gap-8   p-3   text-primary-black font-semibold text-xs ">
                                <li className="hover:text-p-orange duration-250"><Link href="/arrivals">NEW ARRIVALS</Link ></li>
                                <li className="hover:text-p-orange duration-250"><Link href="">BEST SELLERS</Link ></li>
                                <li className="hover:text-p-orange duration-250"><Link href="">CLOTHING</Link ></li>
                                <li className="hover:text-p-orange duration-250"><Link href="">FOOTWEAR</Link ></li>
                                <li className="hover:text-p-orange duration-250"><Link href="">ACCESSORIES</Link ></li>
                                <li className="hover:text-p-orange duration-250"><Link href="">SALE</Link ></li>
                            </ul>
                        </div>

                    </div>

                </div>

            </header>
        </>
    );
};

export default Header;