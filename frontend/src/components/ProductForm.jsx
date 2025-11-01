import { useEffect, useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function ProductForm({ id }) {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    imageUrl: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (id) {
      (async () => {
        try {
          const res = await axios.get(`/products/${id}`);
          setProduct(res.data);
          setPreview(res.data.imageUrl || null);
        } catch (err) {
          toast.error("Failed to load product details");
          console.log(err);
        } finally {
          setLoading(false);
        }
      })();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const formData = new FormData();
      formData.append("data", JSON.stringify(product));
      if (imageFile) formData.append("image", imageFile);

      if (id) {
        await axios.put(`/products/seller/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Product updated successfully!");
        navigate(`/product/${id}`);
      } else {
        await axios.post("/products/seller", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Product created successfully!");
        navigate("/");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Action failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return (
      <div
        className="
          min-h-screen flex items-center justify-center
          bg-linear-to-br from-blue-100 via-purple-100 to-pink-100
          dark:from-gray-950 dark:via-gray-900 dark:to-gray-950
          text-gray-700 dark:text-gray-300
        "
      >
        Loading product details...
      </div>
    );

  return (
    <div
      className="
        min-h-screen flex items-center justify-center px-4 py-10
        bg-linear-to-br from-blue-100 via-purple-100 to-pink-100
        dark:from-gray-950 dark:via-gray-900 dark:to-gray-950
        transition-colors duration-500
      "
    >
      <form
        onSubmit={handleSubmit}
        className="
          w-full max-w-md bg-white dark:bg-gray-900
          p-6 sm:p-8 rounded-2xl shadow-xl
          border border-gray-200 dark:border-gray-800
          transition-all duration-300
        "
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800 dark:text-gray-100">
          {id ? "Edit Product" : "Add Product"}
        </h2>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            Product Image
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="
              w-full text-sm border border-gray-300 dark:border-gray-700
              p-2 rounded-lg bg-gray-50 dark:bg-gray-800
              focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500
              transition
            "
          />
          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="w-full h-48 object-cover rounded-lg mt-3 border border-gray-200 dark:border-gray-700"
            />
          )}
        </div>
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          required
          className="
            w-full p-3 mb-3 rounded-lg border border-gray-300 dark:border-gray-700
            bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-500
            transition
          "
        />
        <textarea
          name="description"
          placeholder="Description"
          value={product.description}
          onChange={handleChange}
          required
          rows="3"
          className="
            w-full p-3 mb-3 rounded-lg border border-gray-300 dark:border-gray-700
            bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-500
            transition
          "
        />

        <input
          type="number"
          name="price"
          placeholder="Price (₹)"
          value={product.price}
          onChange={handleChange}
          required
          min="0"
          step="0.01"
          className="
            w-full p-3 mb-3 rounded-lg border border-gray-300 dark:border-gray-700
            bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500
            transition
          "
        />

        <input
          type="number"
          name="stock"
          placeholder="Available Stock"
          value={product.stock}
          onChange={handleChange}
          required
          min="0"
          className="
            w-full p-3 mb-5 rounded-lg border border-gray-300 dark:border-gray-700
            bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-pink-400 dark:focus:ring-pink-500
            transition
          "
        />

        <button
          type="submit"
          disabled={saving}
          className="
            w-full py-3 rounded-lg font-semibold text-white
            bg-linear-to-r from-blue-500 via-purple-500 to-pink-500
            hover:from-blue-600 hover:via-purple-600 hover:to-pink-600
            disabled:opacity-70 disabled:cursor-not-allowed
            transition-all duration-300 shadow-md
          "
        >
          {saving
            ? id
              ? "Updating..."
              : "Creating..."
            : id
            ? "Update Product"
            : "Create Product"}
        </button>
      </form>
    </div>
  );
}
