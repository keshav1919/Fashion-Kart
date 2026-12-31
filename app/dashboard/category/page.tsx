"use client"


import React, { useState } from "react"
import { toast } from "sonner"



const page = () => {

    const [inputData, setInputData] = useState({
        categoryName: '',
        description: ''
    })

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        console.log(inputData)


        try {
            const response = await fetch('http://localhost:5000/api/category/new',
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(inputData)
                }
            )

            const result = await response.json()
            if (!response.ok) {

                throw new Error(result.message)
            }

            console.log(result)
            toast.success("sucess uploaded catogary")
            setInputData({
                categoryName: '',
                description: ''
            })
        } catch (error) {
            console.log(error)
            if (error instanceof Error) {
                toast.error(error.message)
            } else {
                toast.error("Something went wrong!");
            }

        }

    }


    return (
        <div>
            <div className="p-5 bg-secondary h-screen ">

                <form onSubmit={handleSubmit} action="">

                    <label htmlFor="name"> enter category name  </label>
                    <input value={inputData.categoryName} onChange={(e) => setInputData({ ...inputData, categoryName: e.target.value })} className=" block bg-white p-4 rounded-lg " type="text" placeholder=" Etner category name " required id="name" />
                    <label htmlFor="name"> description  </label>
                    <input value={inputData.description} onChange={(e) => setInputData({ ...inputData, description: e.target.value })} required className=" block bg-white p-4 rounded-lg " type="text" placeholder=" Etner description " id="name" />

                    <button type="submit" className="p-4 bg-green-400 rounded-lg m-4 hover:bg-green-600 cursor-pointer">submit</button>
                </form>

            </div>
        </div>
    )
}

export default page
