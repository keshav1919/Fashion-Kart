
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ArrowLeft, ShoppingBag } from "lucide-react";

const NotFound = () => {
    return (
        <main className="min-h-screen bg-primary flex items-center justify-center px-5 overflow-hidden">

            <div className="relative w-full max-w-3xl text-center">

                {/* Floating elements */}
                <motion.div
                    animate={{ y: [0, -18, 0], rotate: [0, 10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute top-5 left-5 md:left-20 text-orange-text opacity-40"
                >
                    <ShoppingBag size={35} />
                </motion.div>

                <motion.div
                    animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }}
                    transition={{ duration: 5, repeat: Infinity }}
                    className="absolute bottom-10 right-5 md:right-20 text-orange-text opacity-40"
                >
                    <ShoppingBag size={28} />
                </motion.div>

                {/* 404 */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="flex justify-center items-center gap-2 md:gap-5"
                >
                    {["4", "0", "4"].map((number, index) => (
                        <motion.span
                            key={index}
                            animate={{
                                y: [0, -12, 0],
                            }}
                            transition={{
                                duration: 2,
                                delay: index * 0.2,
                                repeat: Infinity,
                            }}
                            className="text-[110px] md:text-[190px] font-black leading-none tracking-tighter text-orange-text"
                        >
                            {number}
                        </motion.span>
                    ))}
                </motion.div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="mt-8"
                >
                    <p className="text-sm uppercase tracking-[5px] text-orange-text font-semibold mb-4">
                        Oops! Page Not Found
                    </p>

                    <h1 className="text-3xl md:text-5xl font-bold text-primary-black-text">
                        Looks like you're lost.
                    </h1>

                    <p className="text-secondary mt-5 max-w-md mx-auto leading-7">
                        The page you're looking for doesn't exist or
                        may have been moved. Let's get you back on track.
                    </p>
                </motion.div>

                {/* Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="flex flex-col sm:flex-row justify-center gap-4 mt-9"
                >
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-orange-text text-white font-semibold hover:opacity-90 transition-all hover:-translate-y-1"
                    >
                        <Home size={18} />
                        Back to Home
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-primary-black-text/20 text-primary-black-text font-semibold hover:bg-orange-text hover:text-white transition-all"
                    >
                        <ArrowLeft size={18} />
                        Go Back
                    </button>
                </motion.div>

                {/* Footer text */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-16 text-xs tracking-widest text-secondary uppercase"
                >
                    Don't worry, your style journey continues.
                </motion.p>

            </div>
        </main>
    );
};

export default NotFound;
