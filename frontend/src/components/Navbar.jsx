import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Moon, Sun, Menu, X } from "lucide-react";
import axios from "../api/axios";

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;
      try {
        const res = await axios.get("/auth/me");
        setUser(res.data);
      } catch (err) {
        console.error("Failed to fetch user info", err);
      }
    };
    fetchUser();

    const handleUserChange = () => fetchUser();
    window.addEventListener("userChanged", handleUserChange);

    return () => {
      window.removeEventListener("userChanged", handleUserChange);
    };
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
    window.dispatchEvent(new Event("userChanged"));
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md dark:shadow-gray-800 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            to="/"
            className="text-2xl font-bold text-blue-600 dark:text-blue-400 tracking-wide"
          >
            ShopSync
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className="hover:text-blue-500 dark:hover:text-blue-400 dark:text-blue-200 transition"
            >
              Products
            </Link>

            {user?.role === "BUYER" && (
              <Link
                to="/orders"
                className="hover:text-blue-500 dark:hover:text-blue-400 dark:text-blue-200 transition"
              >
                Orders
              </Link>
            )}

            {user?.role === "SELLER" && (
              <Link
                to="/product/new"
                className="hover:text-blue-500 dark:hover:text-blue-400 dark:text-blue-200 transition"
              >
                Add Product
              </Link>
            )}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:scale-110 transition-transform"
            >
              {darkMode ? (
                <Moon className="text-yellow-400" size={20} />
              ) : (
                <Sun className="text-orange-500" size={20} />
              )}
            </button>

            {user ? (
              <>
                <span className="font-medium text-gray-800 dark:text-gray-200">
                  {user.name}{" "}
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    ({user.role})
                  </span>
                </span>
                <button
                  onClick={logout}
                  className="bg-red-500 hover:bg-red-600 lg:ml-6 text-white px-3 py-1 rounded-lg transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-1.5 rounded-lg border border-blue-500 text-blue-600 
             dark:text-blue-400 dark:border-blue-400 
             hover:bg-blue-500 hover:text-white dark:hover:bg-blue-400 
             transition duration-300"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="px-4 py-1.5 rounded-lg bg-blue-600 text-white 
             hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 
             shadow-sm transition duration-300"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-gray-700 dark:text-gray-200"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-gray-100 dark:bg-gray-800 border-t border-gray-300 dark:border-gray-700 px-4 py-3 space-y-3">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block hover:text-blue-500 dark:hover:text-blue-400 dark:text-blue-200"
          >
            Products
          </Link>

          {user?.role === "BUYER" && (
            <Link
              to="/orders"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-blue-500 dark:hover:text-blue-400 dark:text-blue-200"
            >
              Orders
            </Link>
          )}

          {user?.role === "SELLER" && (
            <Link
              to="/product/new"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-blue-500 dark:hover:text-blue-400"
            >
              Add Product
            </Link>
          )}

          <div className="flex items-center justify-between">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700"
            >
              {darkMode ? (
                <Moon className="text-yellow-400" size={20} />
              ) : (
                <Sun className="text-orange-500" size={20} />
              )}
            </button>

            {user ? (
              <>
                <span className="text-gray-800 dark:text-gray-200">
                  {user.name} ({user.role})
                </span>
                <button
                  onClick={() => {
                    logout();
                    setMenuOpen(false);
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="space-x-3">
                <Link
                  to="/login"
                  className="px-4 py-1.5 rounded-lg border border-blue-500 text-blue-600 
             dark:text-blue-400 dark:border-blue-400 
             hover:bg-blue-500 hover:text-white dark:hover:bg-blue-400 
             transition duration-300"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="px-4 py-1.5 rounded-lg bg-blue-600 text-white 
             hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 
             shadow-sm transition duration-300"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
