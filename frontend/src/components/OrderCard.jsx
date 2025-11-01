import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";

export default function OrderCard({ order }) {
  const [imageUrl, setImageUrl] = useState("/placeholder.png");

  const createdDate = new Date(order.createdAt);
  const deliveryDate = new Date(createdDate);
  deliveryDate.setDate(createdDate.getDate() + 3);

  const product = order.items[0];

  useEffect(() => {
    const fetchProductImage = async () => {
      try {
        const res = await axios.get(`/products/${product.productId}`);
        if (res.data?.imageUrl) {
          setImageUrl(res.data.imageUrl);
        } else if (res.data?.image) {
          setImageUrl(res.data.image);
        }
      } catch (err) {
        console.log("Error fetching product image:", err);
      }
    };
    if (product?.productId) fetchProductImage();
  }, [product?.productId]);

  const getStatusStyle = () => {
    switch (order.status) {
      case "DELIVERED":
        return "bg-green-500/80 text-white";
      case "CANCELLED":
        return "bg-red-500/80 text-white";
      default:
        return "bg-yellow-500/80 text-white";
    }
  };

  return (
    <Link
      to={`/orders/${order.id}`}
      className="block group transition-transform hover:scale-[1.015]"
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/40 dark:border-gray-800 bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl shadow-md hover:shadow-xl transition-all duration-300">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-5 sm:p-6">
          <div className="shrink-0">
            <img
              src={imageUrl}
              alt={product?.productName}
              className="w-28 h-28 object-cover rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm"
              onError={(e) => (e.target.src = "/placeholder.png")}
            />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h2 className="font-semibold text-lg text-gray-800 dark:text-gray-100 mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              {product?.productName}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              ₹{product?.price} × {product?.quantity}
            </p>
            <p className="text-sm font-medium text-gray-800 dark:text-gray-200 mt-1">
              Total: ₹{order?.totalAmount.toFixed(2)}
            </p>

            <div className="text-xs text-gray-500 dark:text-gray-400 mt-3 space-y-1">
              <p>Confirmed on: {createdDate.toLocaleDateString()}</p>
              <p>Expected Delivery: {deliveryDate.toLocaleDateString()}</p>
            </div>
          </div>

          <div
            className={`absolute top-3 right-3 px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm ${getStatusStyle()}`}
          >
            {order.status}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-[3px] bg-linear-to-r from-purple-500 via-pink-500 to-blue-500 opacity-80" />
      </div>
    </Link>
  );
}
