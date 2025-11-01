import { useEffect, useState } from "react";
import axios from "../api/axios";
import OrderCard from "../components/OrderCard";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("/orders/buyer");
      setOrders(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-linear-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 transition-all duration-500">
        <p className="text-gray-700 dark:text-gray-300 text-lg animate-pulse">
          Loading your orders...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 transition-colors duration-500 py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-extrabold text-center mb-10 bg-clip-text text-transparent bg-linear-to-r from-purple-600 to-pink-500 dark:from-blue-400 dark:to-purple-500 drop-shadow-sm"
        >
          My Orders
        </motion.h1>
        {orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col justify-center items-center mt-20 text-gray-700 dark:text-gray-300"
          >
            <p className="text-xl font-semibold">No orders found</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Once you make a purchase, your orders will appear here.
            </p>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8"
          >
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="backdrop-blur-xl bg-white/60 dark:bg-gray-900/70 border border-white/40 dark:border-gray-800 rounded-3xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 overflow-hidden"
              >
                <div className="p-5 sm:p-6">
                  <OrderCard order={order} />
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
