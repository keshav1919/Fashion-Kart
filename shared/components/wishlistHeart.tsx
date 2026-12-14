
"use client";

import { useState } from "react";

const WishlistButton = () => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsWishlisted((prev) => !prev)}
      aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={isWishlisted}
      className="p-2 text-black hover:cursor-pointer"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill={isWishlisted ? "#ef4444" : "none"}
        stroke={isWishlisted ? "#ef4444" : "currentColor"}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-all duration-200 xs:size-4 size-3"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
      </svg>
    </button>
  );
};

export default WishlistButton;
