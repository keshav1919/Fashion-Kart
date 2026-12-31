'use client'

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

type signUpType = {
  name: string,
  email: string,
  password: string
}

const SignUpCard = () => {


  const [inputData, setInputData] = useState<signUpType>({
    name: '',
    email: '',
    password: ''
  })

  // const [inlineError , setInlineError] = useState({
  //   name : ;
  // })

  // const [error, setError] = useState("")

  const handleChange = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const { name, email, password } = inputData;

    if (name.trim().length < 3) {

      return toast.error("Name must be at least 3 characters!")
    }
    if (password.length < 8) {
      return toast.error("Password must be at least 8 characters!")
    }

    try {

      const response = await fetch('http://localhost:5000/api/user/signup', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inputData)
      })

      const result = await response.json()
      if (!response.ok) {
        throw new Error(result.message)
      }

      console.log(result)
      toast.success("Account Sucess fully Created!!")

      setInputData({
        name: "",
        email: "",
        password: ""
      });
      } catch (error) {
        console.log(error)
        if (error instanceof Error) {
          toast.error(error.message)
        } else {
          toast.error("Something went wrong!");
        }

      // setError("Something Went Wrong")
    }

    // const result = {
    //   name: inputData.name,
    //   email: inputData.email,
    //   password: inputData.password
    // }
    // console.log(result)
  }


  return (
    <section className="bg-section-bg h-screen center">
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


          <form onSubmit={handleChange} action="" className="flex flex-col gap-5">
            <div>
              <label htmlFor="name" className="block text-[10px] font-bold text-primary-black mb-2"
              >
                FULL NAME
              </label>
              <input value={inputData.name} required
                onChange={(e) => setInputData({ ...inputData, name: e.target.value })}
                id="name" type="text" placeholder="Your full name" className="w-full px-3.5 py-3.5 text-xs bg-input-bg text-primary-black placeholder:text-input-placeholder border border-catogary-border focus:border-p-orange transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-[10px] font-bold text-primary-black mb-2">
                EMAIL ADDRESS
              </label>
              <input value={inputData.email} required
                onChange={(e) => setInputData({ ...inputData, email: e.target.value })}
                id="email"
                type="email" placeholder="name@example.com" className="w-full px-3.5 py-3.5 text-xs bg-input-bg text-primary-black placeholder:text-input-placeholder border border-catogary-border focus:border-p-orange transition-colors"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-[10px] font-bold text-primary-black mb-2"
              >
                PASSWORD
              </label>
              <input value={inputData.password} required min={3}
                onChange={(e) => setInputData({ ...inputData, password: e.target.value })}
                id="password" type="password" placeholder="Create a password" className="w-full px-3.5 py-3.5 text-xs bg-input-bg text-primary-black placeholder:text-input-placeholder border border-catogary-border focus:border-p-orange transition-colors"
              />
            </div>

            <button type="submit" className="w-full py-4 text-xs font-bold bg-primary-black text-background hover:bg-p-orange hover:text-white transition-colors cursor-pointer" >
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