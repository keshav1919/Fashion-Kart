import BlurText from "@/components/BlurText"
import CountUp from "../animations/CountUp"


const Hero = () => {
    return (
        <div>
            <main>
                <div className="grid md:grid-cols-2 md:grid-rows-1 grid-rows-2 w-full ">
                    {/* content  */}
                    <div className="bg-hero-bg py-20 px-6 md:py-30 md:px-20 flex flex-col gap-8">
                        {/* text content  */}
                        <div className="flex gap-6 flex-col max-w-110">
                            <p className="text-xs text-p-orange font-bold leading-[140%] tracking-[3px]">
                                THE NEW SEASON COLLECTION
                            </p>
                            <h2 className="text-4xl md:text-5xl lg:text-7xl inline text-primary-black font-playfair  flex-wrap gap-x-3">

                                <BlurText
                                    text="Wear your own"
                                    animateBy="words"
                                    effect="blur"
                                    direction="bottom"
                                    delay={120}
                                    className="inline"
                                />

                                <span className="text-p-orange italic">
                                    <BlurText
                                        text="story."
                                        animateBy="letters"
                                        effect="blur"
                                        direction="bottom"
                                        delay={80}
                                        className="inline"
                                    />
                                </span>

                            </h2>

                            <span className="text-secondary text-sm leading-[180%]">Discover thoughtfully selected styles for every version of you. Fresh fits, timeless essentials and everyday favourites. </span>
                        </div>

                        {/* btn  */}
                        <button className="py-4 px-7 bg-primary-black w-fit text-background font-bold text-xs text-nowrap hover:bg-white hover:text-black duration-300 hover:border cursor-pointer">
                            <BlurText
                                text="EXPLORE COLLECTION  →"
                                animateBy="letters"
                                effect="drift"
                                direction="left"
                                delay={10}
                                className="inline"
                            />

                        </button>

                    </div>

                    {/* bg img  */}
                    <div className="relative">
                        <img className="absolute inset-0 w-full h-full object-cover" src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&q=85" alt="hero img " />
                        <div className="absolute bg-background left-4 bottom-4 py-4 px-6 leading-[150%] flex flex-col">
                            <span className="text-primary-black font-bold text-xs">
                                NEW SEASON /

                                <CountUp
                                    from={1999}
                                    to={2026}
                                    duration={2}
                                    separator=""
                                    trigger="view"
                                /> 
                            </span>

                            <span className="text-secondary text-[10px] ">Find your everyday style </span>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    )
}

export default Hero
