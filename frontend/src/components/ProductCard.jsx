import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="
        border border-white/40 dark:border-gray-600/40 
        rounded-2xl shadow-md hover:shadow-lg 
        p-3 sm:p-4 
        bg-white/70 dark:bg-gray-800/70 
        backdrop-blur-lg 
        cursor-pointer transition-all transform hover:scale-[1.02] 
        flex flex-col
      "
    >
      {product.imageUrl && (
        <div className="w-full aspect-4/3 overflow-hidden rounded-xl mb-3">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-col justify-between grow">
        <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-gray-100 line-clamp-2">
          {product.name}
        </h2>
        <p className="text-gray-800 dark:text-gray-300 font-medium mt-1 sm:mt-2 text-sm sm:text-base">
          ₹{product.price}
        </p>
      </div>
    </div>
  );
}
