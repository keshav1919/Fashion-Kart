'use client'

import BlurText from "@/components/BlurText"

const Subscribe = () => {
    return (
        <div className="section bg-hero-bg">
            <div className="container">
                {/* main   */}
                <div className="mx-auto flex flex-col gap-7">
                    {/* content  */}
                    <div className="flex justify-center gap-3 text-center flex-col ">
                        <p className="text-p-orange text-[10px] font-bold  tracking-[3px]">STAY IN THE LOOP</p>
                        <h2 className="font-playfair text-4xl  text-primary-black">Good style, delivered.</h2>
                        <span className="text-secondary  text-xs ">Sign up for new arrivals, style inspiration and exclusive offers.</span>
                    </div>

                    {/* input  */}
                    <form action="">
                        <div className=" max-w-md w-full mx-auto ">

                            <label className="bg-input-bg flex" htmlFor="ab2">
                                <input className="w-full p-4 outline-none text-sm md:text-base placeholder:text-xs" type="email" name="" id="ab2" placeholder="Enter your email address" />
                                <button className="py-4.25  px-5 bg-primary-black w-fit text-background font-bold text-xs text-nowrap hover:bg-white hover:text-black duration-300 hover:border cursor-pointer">


                                    <BlurText
                                        text="SUBSCRIBE →"
                                        animateBy="letters"
                                        effect="drift"
                                        direction="top"
                                        delay={10}
                                        className="inline"
                                    />
                                </button>
                            </label>
                        </div>
                    </form>
                </div>
            </div>

        </div>
    )
}

export default Subscribe
