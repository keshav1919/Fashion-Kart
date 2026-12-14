import Link from "next/link";

const linkClass =
  "block my-[13px] text-[11px] text-secondary text-left hover:text-p-orange";

const Footer = () => {
  return (
    <footer className="bg-primary border-t border-stone-200 dark:border-stone-800">
      <div className="container py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-9">
          {/* brand */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="text-2xl font-extrabold tracking-tight text-primary-black"
            >
              Fastion<span className="text-p-orange">Kart.</span>
            </Link>
            <p className="text-xs text-secondary leading-6 mt-4 max-w-65">
              Fashion for every version of you. Discover your style with our
              curated collection of everyday essentials.
            </p>
          </div>

          {/* shop */}
          <div>
            <h3 className="text-xs font-bold mb-5 text-primary-black">SHOP</h3>
            <Link href="/products?category=Women" className={linkClass}>
              Women
            </Link>
            <Link href="/products?category=Men" className={linkClass}>
              Men
            </Link>
            <Link href="/products?category=Kids" className={linkClass}>
              Kids
            </Link>
            <Link href="/products" className={linkClass}>
              All products
            </Link>
          </div>

          {/* help */}
          <div>
            <h3 className="text-xs font-bold mb-5 text-primary-black">HELP</h3>
            <Link href="/contact" className={linkClass}>
              Contact us
            </Link>
            <Link href="/shipping" className={linkClass}>
              Shipping information
            </Link>
            <Link href="/returns" className={linkClass}>
              Returns &amp; exchanges
            </Link>
            <Link href="/faqs" className={linkClass}>
              FAQs
            </Link>
          </div>

          {/* account */}
          <div>
            <h3 className="text-xs font-bold mb-5 text-primary-black">
              ACCOUNT
            </h3>
            <Link href="/profile" className={linkClass}>
              My account
            </Link>
            <Link href="/wishlist" className={linkClass}>
              Wishlist
            </Link>
            <Link href="/cart" className={linkClass}>
              Shopping bag
            </Link>
            <Link href="/login" className={linkClass}>
              Sign in
            </Link>
          </div>
        </div>

        <div className="border-t border-stone-200 dark:border-stone-800 mt-12 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-[10px] text-secondary">
          <span>© 2026 FastionKart. All rights reserved.</span>
          <span>Designed for everyday style.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;