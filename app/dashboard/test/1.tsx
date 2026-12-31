'use client'

import { useState } from "react"

const page = () => {


    // const [data, setData] = useState({
    //     name: ''
    // })
    const [inputData, setInputData] = useState<any>()
    // const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    //     e.preventDefault()

    //     console.log(inputData)
    // }

    console.log(inputData, "===============")

    return (
        <div className="p-4">

            <form action="">

                <input type="file"  onChange={(e) => console.log(e.target.files?.[0])}  />
                {/* <select onChange={(e) => setInputData(e.target.value)} className="rounded-lg p-2 border-2 border-p-orange m-5" id="fruit-select" name="fruit">
                    <option value="" disabled selected>-- Select a fruit --</option>
                    <option value="apple" >Apple</option>
                    <option value="banana">Banana</option>
                    <option value="mango">Mango</option>
                </select> */}

                <input type="checkbox" id="abc" value={'dsa'} onChange={(e) => setInputData(e.target.checked)} />

                <label htmlFor="abc"> keshav       </label>


                {/* <button className="p-4 bg-emerald-300 rounded-lg" type="submit">submit</button> */}
            </form>


            <h1>{
                inputData
            }</h1>

        </div>
    )
}

export default page
