import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import axios from "../api/axios";

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [productImages, setProductImages] = useState({});

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await axios.get(`/orders/${id}`);
        setOrder(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchOrder();
  }, [id]);

  useEffect(() => {
    const fetchImages = async () => {
      if (!order) return;
      try {
        const images = {};
        for (const item of order.items) {
          const res = await axios.get(`/products/${item.productId}`);
          images[item.productId] = res.data.imageUrl || "/placeholder.png";
        }
        setProductImages(images);
      } catch (err) {
        console.error("Error fetching product images:", err);
      }
    };
    fetchImages();
  }, [order]);

  if (!order) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-linear-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
        <p className="text-gray-700 dark:text-gray-300 animate-pulse text-lg">
          Loading order details...
        </p>
      </div>
    );
  }

  const createdAt = new Date(order.createdAt);
  const shippedAt = order.shippedAt ? new Date(order.shippedAt) : null;
  const deliveredAt = order.deliveredAt ? new Date(order.deliveredAt) : null;

  const deliveryDate = new Date(createdAt);
  deliveryDate.setDate(createdAt.getDate() + 3);

  const steps = [
    { label: "Confirmed", date: createdAt, active: true },
    { label: "Shipped", date: shippedAt, active: !!shippedAt },
    { label: "Delivered", date: deliveredAt, active: !!deliveredAt },
  ];

  const activeCount = steps.filter((s) => s.active).length;
  const progress = activeCount === 1 ? 33 : activeCount === 2 ? 66 : 100;

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 py-10 px-4 sm:px-6 flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-3xl backdrop-blur-xl bg-white/60 dark:bg-gray-900/60 border border-white/40 dark:border-gray-800 rounded-3xl shadow-lg p-6 sm:p-8"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-100">
            Order Details
          </h1>
          <Link
            to="/orders"
            className="text-sm text-purple-600 dark:text-purple-400 hover:underline font-medium"
          >
            ← Back to Orders
          </Link>
        </div>

        <div className="mb-8 space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            <span className="font-semibold">Order ID:</span> {order.id}
          </p>
          <p>
            <span className="font-semibold">Total Amount:</span> ₹
            {order.totalAmount.toFixed(2)}
          </p>
          <p>
            <span className="font-semibold">Status:</span>{" "}
            <span
              className={`font-semibold ${
                order.status === "DELIVERED"
                  ? "text-green-500"
                  : order.status === "CANCELLED"
                  ? "text-red-500"
                  : "text-yellow-500"
              }`}
            >
              {order.status}
            </span>
          </p>
          {order.status !== "DELIVERED" ? (
            <p>
              <span className="font-semibold">Expected Delivery:</span>{" "}
              {deliveryDate.toLocaleDateString()}
            </p>
          ) : (
            <p>
              <span className="font-semibold">Delivered On:</span>{" "}
              {deliveredAt.toLocaleDateString()}
            </p>
          )}
        </div>

        <div className="relative mb-12">
          <div className="absolute top-4 left-0 right-0 h-1 bg-gray-300 dark:bg-gray-700 rounded"></div>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute top-4 left-0 h-1 bg-linear-to-r from-green-400 to-green-600 rounded"
          ></motion.div>

          <div className="relative flex justify-between z-10">
            {steps.map((step, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center w-1/3"
              >
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{
                    scale: step.active ? 1.1 : 1,
                    backgroundColor: step.active ? "#22c55e" : "#9ca3af",
                  }}
                  transition={{ duration: 0.4 }}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold shadow-md"
                >
                  {i + 1}
                </motion.div>
                <p className="text-sm mt-2 font-medium text-gray-800 dark:text-gray-100">
                  {step.label}
                </p>
                {step.date && (
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {step.date.toLocaleDateString()}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {order.items.map((item, idx) => {
            const imageUrl =
              productImages[item.productId] || "/placeholder.png";
            return (
              <div
                key={idx}
                className="py-4 flex flex-col sm:flex-row items-center sm:items-start gap-4"
              >
                <img
                  src={imageUrl}
                  alt={item.productName}
                  className="w-24 h-24 object-cover rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm"
                />
                <div className="flex-1 text-center sm:text-left">
                  <p className="font-semibold text-gray-800 dark:text-gray-100">
                    {item.productName}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    ₹{item.price} × {item.quantity}
                  </p>
                </div>
                <p className="font-medium text-gray-800 dark:text-gray-100">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 bg-white/40 dark:bg-gray-800/60 p-4 rounded-2xl border border-white/30 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-1">
            Delivery Address
          </h2>
          <p className="text-gray-700 dark:text-gray-300">
            {order.address.city}, {order.address.state}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
