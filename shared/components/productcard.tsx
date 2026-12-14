import { CatIcon } from "lucide-react"
import WishlistButton from "./wishlistHeart"
import Link from "next/link"

// (parameter) product: {
//  catogary: string;
//  title: string;
//  orignalPrice: number;
//  sellPrice: number;
//  discount: number;
//  thumbnale: string;
//  badge: string;
// }
interface Product {
  id: number,
  catogary: string,
  title: string,
  orignalPrice: number,
  sellPrice: number,
  discount: number,
  thumbnale: string,
  // images? : string
  badge: string,

}

interface ProductCardProps {
  product: Product
}

const Productcard = ({ product }: ProductCardProps) => {
  return (
    <div className="flex flex-col gap-3 hover:cursor-pointer ">
      {/* img container */}
      <div className="aspect-3/4 max-w-74.5 w-full bg-white relative overflow-hidden">
        <img className="w-full object-cover mx-auto" src={product.thumbnale} alt={product.title} />
        <div className="absolute top-3 left-3 bg-white rounded-2xl text-black text-[9px] xs:px-2 xs:py-2 font-semibold">{product.badge}</div>
        <div className="absolute top-1 right-1 xs:top-3 xs:right-3  bg-white shadow-2xs rounded-full  ">{<WishlistButton />}</div>


      </div>
      {/* product details  */}
      <div className="">
        <span className="text-secondary text-[10px] leading-[140%] ">{product.catogary}</span>
        <p className="text-xs font-semibold text-primary-black mt-1 mb-2">{product.title}</p>
        {/* price  */}

        <div className="flex items-center gap-1.5">
          <span className="text-primary-black text-xs font-bold ">₹{product.sellPrice}</span>
          <span className="text-[10px] text-secondary line-through">₹{product.orignalPrice}</span>
          <span className="text-[9px] text-off-green">{product.discount}% OFF</span>
        </div>

      </div>


    </div>

  )
}

export default Productcard
