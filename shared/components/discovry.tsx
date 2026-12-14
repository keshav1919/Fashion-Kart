import BlurText from "@/components/BlurText"


const Discovry = () => {
  return (
    <div className="section bg-primary">
      <div className="container">
        <div className="grid md:grid-cols-2 md:grid-rows-1 grid-rows-2 w-full ">
          <div className="relative">
            <img className="absolute inset-0 w-full h-full object-cover" src="/img/discovery-ad.jpg" alt="hero img " />

          </div>
          {/* content  */}
          <div className="bg-hero-bg py-10 px-6 md:py-30 md:px-14 flex flex-col gap-8">
            {/* text content  */}
            <div className="flex gap-6 flex-col ">
              <p className="text-xs text-p-orange font-bold leading-[140%] tracking-[3px]">
                THE EVERYDAY EDIT
              </p>
              <h2 className="text-4xl md:text-4xl lg:text-5xl text-primary-black font-playfair">
                Style that feels like you.
              </h2>

              <span className="text-secondary text-sm leading-[180%]">Build a wardrobe that works beyond trends. Explore versatile pieces made for your everyday moments.  </span>
            </div>

            {/* btn  */}
            <button className="py-4 px-7 bg-primary-black w-fit text-background font-bold text-xs text-nowrap hover:bg-white hover:text-black duration-300 hover:border cursor-pointer">


              <BlurText
                text="DISCOVER THE EDIT →"
                animateBy="letters"
                effect="tilt"
                direction="left"
                delay={10}
                className="inline"
              />
            </button>

          </div>

          {/* bg img  */}


        </div>
      </div>
    </div>
  )
}

export default Discovry
