'use client'
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

type inputDataType = {
    email: string,
    password: string
}


const LoginCard = () => {

    const [inputData, setInputData] = useState<inputDataType>({
        email: '',
        password: '',
    })

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        try {
            const response = await fetch('http://localhost:5000/api/user/login', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(inputData)
            })

            const result = await response.json()
            if (!response.ok) {
                throw new Error(result.message)
            }
            console.log(result)

            toast.success("login sucess")

            setInputData({
                email: '',
                password: '',
            })
        } catch (error) {

            if (error instanceof Error) {
                toast.error(error.message)
            } else {
                toast.error('Something Went Wrong')

            }
        }

    }



    return (
        <section className="bg-section-bg section center">
            <div className="container">
                <div className="max-w-md mx-auto bg-primary border border-catogary-border p-7 sm:p-10">
                    <span className="text-p-orange text-[10px] tracking-[3px] font-bold">
                        WELCOME BACK
                    </span>

                    <h1 className="font-playfair text-4xl text-primary-black mt-3">
                        Sign in.
                    </h1>

                    <p className="text-xs text-secondary mt-3 mb-7">
                        Enter your details to access your account.
                    </p>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <div>
                            <label htmlFor="email" className="block text-[10px] font-bold text-primary-black mb-2">
                                EMAIL ADDRESS
                            </label>

                            <input value={inputData.email} onChange={(e) => setInputData({ ...inputData, email: e.target.value })} required
                                id="email" type="email" placeholder="name@example.com" className="w-full px-3.5 py-3.5 text-xs bg-input-bg text-primary-black placeholder:text-input-placeholder border border-catogary-border focus:border-p-orange transition-colors" />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-[10px] font-bold text-primary-black mb-2">
                                PASSWORD
                            </label>

                            <input value={inputData.password} onChange={(e) => setInputData({ ...inputData, password: e.target.value })} required
                                id="password" type="password" placeholder="Enter your password" className="w-full px-3.5 py-3.5 text-xs bg-input-bg text-primary-black placeholder:text-input-placeholder border border-catogary-border focus:border-p-orange transition-colors" />
                        </div>

                        <div className="flex justify-end -mt-2">
                            <Link href="#" className="text-[11px] text-secondary hover:text-p-orange transition-colors">
                                Forgot password?
                            </Link>
                        </div>

                        <button type="submit" className="w-full py-4 text-xs font-bold bg-primary-black text-background hover:bg-p-orange hover:text-white transition-colors cursor-pointer">
                            SIGN IN →
                        </button>
                    </form>

                    <p className="text-center text-xs text-secondary mt-6">
                        New to FashionKart?{" "}
                        <Link href="/signup" className="text-p-orange font-bold">
                            Create account
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default LoginCard;
