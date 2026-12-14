
const FinishingTouch = () => {
    return (
        <div className="section bg-primary">
            <div className="container">
                <div className=" flex flex-col gap-4 lg:gap-8">
                    {/* head   */}
                    <div className="flex justify-between w-full">
                        <div className="">
                            <p className="text-[10px] text-p-orange font-bold tracking-[3px]">COMPLETE YOUR LOOK</p>
                            <h3 className="font-playfair text-2xl sm:text-4xl mt-2 sm:mt-4">The finishing touch</h3>
                        </div>


                    </div>

                    <div className="grid w-full sm:grid-cols-2 gap-3 ">
                        <div className="relative w-full h-60 md:h-100  overflow-hidden group ">
                            <img className="w-full object-cover md:object-cover  absolute h-full  inset-0 md:bottom-[-30%] group-hover:scale-[110%] duration-300" src="/img/mens-shoose.jpg" alt="mens-shoose" />
                            <img className="w-full h-full  absolute bottom-0" src="/img/Container.png" alt="dull" />
                            <div className="absolute bottom-8 left-8 flex flex-col gap-1 md:gap-2 text-white ">
                                <span className="font-bold text-[10px]">STEP INTO STYLE</span>
                                <span className="font-playfair text-4xl">Footwear edit</span>

                            </div>
                        </div>
                        <div className="relative w-full h-60 md:h-100  overflow-hidden group">
                            <img className="w-full h-full object-cover group-hover:scale-[110%] duration-300 absolute inset-0  md:bottom-[-30%]" src="/img/hand-purse.jpg" alt="mens-shoose" />
                            <img className="w-full  absolute bottom-0" src="/img/Container.png" alt="dull" />
                            <div className="absolute bottom-8 left-8 flex flex-col gap-1 md:gap-2 text-white ">
                                <span className="font-bold  text-[10px]">DETAILS MATTER</span>
                                <span className="font-playfair text-4xl test">Accessories</span>

                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    )
}

export default FinishingTouch
