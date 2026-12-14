import Link from "next/link";

const SignUpCard = () => {
  return (
    <section className="bg-section-bg section center">
      <div className="container py-10">
        <div className="max-w-md mx-auto bg-primary border border-catogary-border p-7 sm:p-10">
          <span className="text-p-orange text-[10px] tracking-[3px] font-bold">
            JOIN THE COMMUNITY
          </span>

          <h1 className="font-playfair text-4xl text-primary-black mt-3">
            Create account.
          </h1>

          <p className="text-xs text-secondary mt-3 mb-7">
            Sign up to discover your next favourite look.
          </p>

          <form className="flex flex-col gap-5">
            <div>
              <label htmlFor="name" className="block text-[10px] font-bold text-primary-black mb-2"
              >
                FULL NAME
              </label>
              <input id="name" type="text" placeholder="Your full name" className="w-full px-3.5 py-3.5 text-xs bg-input-bg text-primary-black placeholder:text-input-placeholder border border-catogary-border focus:border-p-orange transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-[10px] font-bold text-primary-black mb-2">
                EMAIL ADDRESS
              </label>
              <input id="email"
                type="email" placeholder="name@example.com" className="w-full px-3.5 py-3.5 text-xs bg-input-bg text-primary-black placeholder:text-input-placeholder border border-catogary-border focus:border-p-orange transition-colors"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-[10px] font-bold text-primary-black mb-2"
              >
                PASSWORD
              </label>
              <input id="password" type="password" placeholder="Create a password" className="w-full px-3.5 py-3.5 text-xs bg-input-bg text-primary-black placeholder:text-input-placeholder border border-catogary-border focus:border-p-orange transition-colors"
              />
            </div>

            <button type="button" className="w-full py-4 text-xs font-bold bg-primary-black text-background hover:bg-p-orange hover:text-white transition-colors cursor-pointer" >
              CREATE ACCOUNT →
            </button>
          </form>

          <p className="text-center text-xs text-secondary mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-p-orange font-bold">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default SignUpCard;