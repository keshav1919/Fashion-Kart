//ai write 

"use client";

import { useState, useRef, useEffect } from "react";

export type SortOption = {
    label: string;
    value: string;
};

const DEFAULT_OPTIONS: SortOption[] = [
    { label: "Recommended", value: "recommended" },
    { label: "Price: Low to High", value: "price-asc" },
    { label: "Price: High to Low", value: "price-desc" },
    { label: "Newest", value: "newest" },
];

type SortDropdownProps = {
    options?: SortOption[];
    value?: string;
    onChange?: (value: string) => void;
    className?: string;
};

export default function SortDropdown({
    options = DEFAULT_OPTIONS,
    value,
    onChange,
    className = "",
}: SortDropdownProps) {
    const [open, setOpen] = useState(false);
    const [internal, setInternal] = useState(options[0].value);
    const ref = useRef<HTMLDivElement>(null);

    const selectedValue = value ?? internal;
    const selected = options.find((o) => o.value === selectedValue) ?? options[0];

    // Bahar click karne par close
    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        document.addEventListener("mousedown", handleClick);
        document.addEventListener("keydown", handleEsc);
        return () => {
            document.removeEventListener("mousedown", handleClick);
            document.removeEventListener("keydown", handleEsc);
        };
    }, []);

    const handleSelect = (opt: SortOption) => {
        setInternal(opt.value);
        onChange?.(opt.value);
        setOpen(false);
    };

    return (
        <div ref={ref} className={`relative inline-block ${className}`}>
            {/* Trigger */}
            <button
                type="button"
                onClick={() => setOpen((p) => !p)}
                aria-haspopup="listbox"
                aria-expanded={open}
                className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 sm:py-4  rounded-sm
                   bg-background border border-catogary-border text-primary-black 
                   font-dm-sans text-xs sm:text-[15px] cursor-pointer transition-colors
                   hover:border-secondary focus:outline-none"
            >
                <span>Sort: {selected.label}</span>
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                >
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            </button>

            {/* Menu */}
            {open && (
                <ul
                    role="listbox"
                    className="absolute left-0 right-0 top-full mt-1 z-50 bg-background 
                     border border-catogary-border shadow-lg py-1"
                >
                    {options.map((opt) => {
                        const isActive = opt.value === selected.value;
                        return (
                            <li
                                key={opt.value}
                                role="option"
                                aria-selected={isActive}
                                onClick={() => handleSelect(opt)}
                                className={`px-7 py-3   text-xs sm:text-[15px] cursor-pointer transition-colors
                  hover:bg-input-bg
                  ${isActive ? "text-p-orange font-medium" : "text-primary-black"}`}
                            >
                                {opt.label}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}