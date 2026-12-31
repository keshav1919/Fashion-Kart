
"use client";

import { useEffect, useState } from "react";

const Page = () => {
    const [data, setData] = useState<any[]>([]);

    const getData = async () => {
        const res = await fetch("http://localhost:5000/api/category/all");
        const result = await res.json();

        setData(result);
    };
    useEffect(() => {

        getData();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="mx-auto max-w-6xl">

                <div className="mb-6">
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Categories
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage all your product categories.
                    </p>
                </div>

                <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
                    <table className="w-full text-left text-sm">

                        <thead className="bg-gray-100 text-gray-600">
                            <tr>
                                <th className="px-6 py-4 font-semibold">ID</th>
                                <th className="px-6 py-4 font-semibold">Category Name</th>
                                <th className="px-6 py-4 font-semibold">Description</th>
                                <th className="px-6 py-4 font-semibold">Created At</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {data.map((item) => (
                                <tr
                                    key={item.id}
                                    className="transition hover:bg-gray-50"
                                >
                                    <td className="px-6 py-4 text-gray-500">
                                        #{item.id}
                                    </td>

                                    <td className="px-6 py-4 font-medium text-gray-900">
                                        {item.categoryName}
                                    </td>

                                    <td className="px-6 py-4 text-gray-600">
                                        {item.description}
                                    </td>

                                    <td className="px-6 py-4 text-gray-500">
                                        {new Date(item.createdAt).toLocaleDateString("en-IN")}
                                    </td>
                                </tr>
                            ))}

                            {data.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="py-10 text-center text-gray-500">
                                        No categories found.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

                <p className="mt-4 text-sm text-gray-500">
                    Total Categories: {data.length + 1}
                </p>

            </div>
        </div>
    );
};

export default Page;
