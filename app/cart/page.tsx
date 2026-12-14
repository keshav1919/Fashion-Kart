import Footer from "@/shared/components/footer"
import Header from "@/shared/components/header"
import { Pridi } from "next/font/google"


const page = () => {

    const cartItems = [
        {
            id: 1,
            name: "Personalised Custom Printed Pullover Hoodie",
            image: "/img/products/hodieblue.png",
            size: "Size: M · Quantity: 1",
            quantity: 1,
            price: 749,
        },
        {
            id: 2,
            name: "Urbano Fashion Men's Oversized Hooded Sweatshirt",
            image: "/img/products/Urbano Fashion Men's Oversized Hooded Sweatshirt.png",
            size: "Size: M · Quantity: 1",
            quantity: 1,
            price: 691,
        },
    ]
    return (
        <div>

            <Header />
            <section className=" bg-primary">
                <div className="container ">
                    <div className="flex flex-col gap-8 sm:p-6">
                        {/* head  */}
                        <div className="flex justify-between w-full ">
                            <div className="">
                                <p className="text-[10px] text-p-orange font-bold tracking-[3px]">YOUR SELECTION</p>
                                <h3 className="font-playfair text-2xl sm:text-4xl mt-2 sm:mt-6">Shopping bag</h3>
                            </div>


                        </div>

                        {/* body  */}
                        <div className="flex gap-6 w-full justify-between flex-col lg:flex-row  " >

                            <div className="  grid  grid-rows-2 w-full max-w-full ">



                                {
                                    cartItems.map((product) => (

                                        <div className="flex justify-between gap-6 border-b border-catogary-border p-4.5 sm:p-6 bg-background">
                                            <div className="aspect-square max-w-27.5 w-full  bg-white">
                                                <img src={product.image} alt={product.image} />
                                            </div>

                                            <div className="flex flex-col w-full">
                                                <span className="text-xs font-bold text-primary-black">{product.name}</span>
                                                <span className="text-secondary text-[10px] mt-2">{product.size}</span>
                                                <span className=" text-xs font-bold text-primary-black my-3">₹{product.price}</span>

                                                <span className="hover:font-extrabold cursor-pointer text-p-orange text-[10px]">REMOVE</span>
                                            </div>
                                        </div>

                                    ))

                                }

                            </div>
                            <div className="bg-background h-fit border border-catogary-border p-5 sm:p-6 w-full lg:max-w-97.5">
                                <h2 className="font-playfair text-2xl text-primary-black">
                                    Order summary
                                </h2>

                                <div className="flex items-center justify-between py-3 text-primary-black text-xs">
                                    <span>Subtotal</span>
                                    <span>₹1,440</span>
                                </div>

                                <div className="flex items-center justify-between py-3 text-primary-black text-xs">
                                    <span>Shipping</span>
                                    <span>FREE</span>
                                </div>

                                <div className="border-t border-catogary-border mt-3 pt-6 flex items-center justify-between text-primary-black font-bold text-sm">
                                    <span>Total</span>
                                    <span>₹1,440</span>
                                </div>

                                <button className="mt-8 flex items-center justify-center gap-2 w-full py-4 bg-primary-black text-background font-semibold uppercase text-[15px] tracking-wide cursor-pointer transition-opacity hover:opacity-90">
                                    Proceed to checkout →
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            <Footer />

        </div>
    )
}

export default page
