'use client'

import { CircleCheckBig, Eye, EyeOff } from "lucide-react";
import { useState } from "react"

type FormData = {
    email: string;
    password: string;
};

type LoginResponse = {
    message: string;
    token: string;
}

const Page = () => {
    const [data, setData] = useState<FormData>({ email: '', password: '' })
    const [submitData, setSubmitData] = useState<LoginResponse | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [showPass, setShowPass] = useState(false)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        // setSubmitData(data)
          setLoading(true)
        setError('')
        try {


            const response = await fetch('http://localhost:5000/api/user/login', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),


            })
            // const result = await response.json()
            const result = await response.json()
            if (!response.ok) {
                throw new Error(result.message)

            }
            console.log(result)
            setSubmitData(result)

        } catch (error) {
            if (error instanceof Error) {
                setError(error.message)
            }
            console.log(error)

        }
        finally {
            setLoading(false)
        }

    }


    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
            <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <h1 className="text-2xl font-semibold text-slate-900">Log in</h1>
                <p className="mt-1 text-sm text-slate-500">Enter your details to continue.</p>

                <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                    <label className="text-sm font-medium text-slate-700">
                        email
                        <input
                            value={data.email}
                            onChange={(e) => setData({ ...data, email: e.target.value })}
                            type="text"
                            placeholder="Enter email"
                            autoComplete="email"
                            required
                            className="inputClass"
                        />
                    </label>
                    <label className="text-sm font-medium" htmlFor="">Password
                    <label className="text-sm font-medium flex w-full justify-between items-center text-slate-700 inputClass">

                        <input
                            value={data.password}
                            onChange={(e) => setData({ ...data, password: e.target.value })}
                            type={showPass ? "text" : 'password'}
                            placeholder="Enter password"
                            autoComplete="current-password"
                            required
                            className=""
                        />
                        {
                            <div className="cursor-pointer" onClick={() => setShowPass(!showPass)}>
                                {
                                    showPass ? <Eye size={20} /> : <EyeOff size={20} />
                                }
                            </div>
                        }
                    </label>
</label>
                    <button
                        type="submit"
                        className="mt-2 cursor-pointer rounded-lg bg-indigo-600 py-2.5 font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                        {loading ? "Loading..." : "Log in"}
                    </button>
                </form>
                {error && (
                    <p className="text-sm text-center p-3 text-red-500">{error}</p>
                )}

                {submitData && (
                    <p className="text-lg text-center flex justify-between w-fit mx-auto gap-3 items-center mt-3  text-green-800 font-bold">
                        <CircleCheckBig /> {submitData.message}
                    </p>
                )}
            </div>
            {/* {submitData && (
                <p role="status" className="absolute top-0 duration-200 right-0 mt-4 rounded-lg bg-red-500 px-3 py-2 text-sm text-white">

                    <div className="font-semibold"> email : {submitData.message}</div>
                    <div className="font-semibold"> Password : {submitData.token}</div>
                </p>
            )} */}


        </main>
    )
}

export default Page