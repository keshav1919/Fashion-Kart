'use client'

import BlurText from "@/components/BlurText"
import PillNav from "@/components/PillNav";
import { Link } from "lucide-react";
import { li } from "motion/react-client"

const ProfileSec = () => {

    const NavCatogarya = [
        { label: "Personal information", href: "/profile/personal-information" },
        { label: "My orders", href: "/profile/orders" },
        { label: "My wishlist", href: "/profile/wishlist" },
        { label: "Sign in / Sign out", href: "/login" },
    ];
    const isDark = document.documentElement.classList.contains("dark");

    const NavCatogary = ["Personal information", "My orders", "My wishlist", "Sign in / Sign out"]
    return (
        <div>
            <div className="py-14 bg-primary">
                <div className="container lg:px-10 ">
                    <div className="sm:p-6 flex flex-col gap-8 w-full">

                        {/* head  */}
                        <div className="flex justify-between ">
                            <div className="">
                                <p className="text-[10px] text-p-orange font-bold tracking-[3px]">YOUR ACCOUNT</p>
                                <h3 className="font-playfair text-2xl sm:text-4xl mt-2 sm:mt-6">My profile</h3>
                            </div>


                        </div>

                        <div className="flex lg:flex-row flex-col gap-6 justify-between w-full relative">
                            {/* nav card  */}
                            <ul className="hidden lg:block bg-background sticky top-30 p-5 h-fit  border border-catogary-border max-w-57.5 w-full">

                                {
                                    NavCatogary.map((item) => (
                                        <li className="text-xs text-primary-black py-3.5 border-b border-catogary-border hover:text-p-orange duration-200 hover:bg-primary hover:px-5 hover:font-semibold cursor-pointer">
                                            {item}
                                        </li>
                                    ))
                                }
                            </ul>

                            <div className="lg:hidden flex gap-2 flex-wrap">
                                {NavCatogarya.map((item, index) => (
                                    <PillNav
                                        key={index}
                                        items={[item]}
                                        layout="split"
                                        // size="lg"
                                        surface="none"
                                        itemStyle="plain"
                                        hoverEffect="fill"
                                        indicator="none"
                                        highlightColor="#A85B43"
                                        highlightTextColor="#FFFFFF"
                                        textColor="var(--primary-black-text)"
                                        collapse="never"
                                        intro={false}
                                        className="flex-col  flex-wrap items-stretch text-lg gap-2 rounded-xl border border-catogary-border bg-primary text-primary-black w-fit"
                                    />
                                ))}
                            </div>

                            <div className="xs:p-9 p-4 bg-background w-full">
                                <form action="" className="flex-col flex  gap-6">
                                    <p className=" text-2xl text-primary-black  font-playfair ">Personal information</p>

                                    {/* inputs  */}
                                    <div className="grid md:grid-cols-2 gap-2 md:gap-5">

                                        <div className="">
                                            <label className="text-[10px] text-primary-black font-bold gap-2 flex-col flex" htmlFor="q1">
                                                <span >FULL NAME</span>

                                                <label className="p-3.5 bg-primary cursor-pointer" htmlFor="q1">
                                                    <input className="w-full font-normal placeholder:text-xs text-base" type="text" name="" id="q1" placeholder="Your name" />
                                                </label>

                                            </label>

                                        </div>
                                        <div className="">
                                            <label className="text-[10px] text-primary-black font-bold gap-2 flex-col flex" htmlFor="q1">
                                                <span >EMAIL ADDRESS</span>

                                                <label className="p-3.5 bg-primary cursor-pointer" htmlFor="q1">
                                                    <input className="w-full font-normal placeholder:text-xs text-base" type="email" name="" id="q1" placeholder="Your email" />
                                                </label>

                                            </label>

                                        </div>
                                        <div className="">
                                            <label className="text-[10px] text-primary-black font-bold gap-2 flex-col flex" htmlFor="q1">
                                                <span >PHONE NUMBER</span>

                                                <label className="p-3.5 bg-primary cursor-pointer" htmlFor="q1">
                                                    <input className="w-full font-normal placeholder:text-xs text-base" type="number" name="" id="q1" placeholder="Your phone number" />
                                                </label>

                                            </label>

                                        </div>
                                        <div className="">
                                            <label className="text-[10px] text-primary-black font-bold gap-2 flex-col flex" htmlFor="q1">
                                                <span >CITY</span>

                                                <label className="p-3.5 bg-primary cursor-pointer" htmlFor="q1">
                                                    <input className="w-full font-normal placeholder:text-xs text-base" type="text" name="" id="q1" placeholder="Your city" />
                                                </label>

                                            </label>

                                        </div>

                                    </div>

                                    <button className="py-4 mt-1 px-7 bg-primary-black w-fit text-background font-bold text-xs text-nowrap hover:bg-white hover:text-black duration-300 hover:border cursor-pointer">
                                        <BlurText
                                            text="SAVE CHANGES"
                                            animateBy="letters"
                                            effect="drift"
                                            direction="left"
                                            delay={0}
                                            className="inline"
                                        />

                                    </button>

                                </form>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProfileSec
