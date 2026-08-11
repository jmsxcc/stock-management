"use client";

import { useEffect, useState } from "react";

type Product = {
  id: number;
  code: string;
  name: string;
  price: number;
  stock: number;
  buyerId: number;
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [open, setOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [role, setRole] = useState<string>("user");
  const [validationError, setValidationError] = useState("");

  const [form, setForm] = useState({
    id: 0,
    code: "",
    name: "",
    price: 0,
    stock: 0,
  });

  const loadUser = async () => {
    const res = await fetch("/api/user");
    const data = await res.json();
    setRole(data.role);
  };

  const loadProducts = async () => {
    try {
      const res = await fetch("/api/products");

      if (!res.ok) {
        setProducts([]);
        return;
      }

      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch {
      setProducts([]);
    }
  };

  useEffect(() => {
    loadUser();
    loadProducts();
  }, []);

  const openAdd = () => {
    setIsEdit(false);
    setValidationError("");

    setForm({
      id: 0,
      code: "",
      name: "",
      price: 0,
      stock: 0,
    });

    setOpen(true);
  };

  const openEdit = (p: Product) => {
    setIsEdit(true);
    setValidationError("");
    setForm(p);
    setOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errors: string[] = [];

    if (!form.name.trim()) {
      errors.push("Please enter product name");
    }

    if (form.price <= 0) {
      errors.push("Price must be greater than 0");
    }

    if (form.stock <= 0) {
      errors.push("Stock must be greater than 0");
    }

    if (errors.length > 0) {
      setValidationError(errors.join("\n"));
      return;
    }

    try {
      const res = await fetch("/api/products", {
        method: isEdit ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        setValidationError("Unable to save product");
        return;
      }

      setOpen(false);
      setValidationError("");
      loadProducts();
    } catch {
      setValidationError("Something went wrong");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this product?")) return;

    await fetch("/api/products", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    loadProducts();
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-2 sm:p-6 text-gray-700 dark:text-gray-200">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-100">
          Products
        </h1>

        {role !== "admin" && (
          <button
            onClick={openAdd}
            className="
              w-full sm:w-auto
              bg-blue-600 hover:bg-blue-700
              text-white
              px-4 py-2.5
              rounded-lg
              shadow
              cursor-pointer
              transition
            "
          >
            + Add Product
          </button>
        )}
      </div>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-200">
            <thead className="bg-gray-200 dark:bg-gray-800">
              <tr>
                <th className="text-left p-4">Code</th>
                <th className="text-left p-4">Name</th>
                <th className="text-right p-4">Price</th>
                <th className="text-right p-4">Stock</th>
                <th className="text-left p-4">Buyer ID</th>

                {role !== "admin" && (
                  <th className="text-center p-4">Action</th>
                )}
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="
                    border-t border-gray-200 dark:border-gray-800
                    hover:bg-gray-50 dark:hover:bg-gray-800/50
                    transition
                  "
                >
                  <td className="p-4 font-medium">{product.code}</td>

                  <td className="p-4">{product.name}</td>

                  <td className="p-4 text-right">
                    ฿{product.price.toLocaleString()}
                  </td>

                  <td className="p-4 text-right">{product.stock}</td>

                  <td className="p-4">{product.buyerId}</td>

                  {role !== "admin" && (
                    <td className="p-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => openEdit(product)}
                          className="
                            bg-yellow-500 hover:bg-yellow-600
                            text-white
                            w-9 h-9
                            rounded
                            flex items-center justify-center
                            cursor-pointer
                            transition
                          "
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M5 21h14c1.1 0 2-.9 2-2v-7h-2v7H5V5h7V3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2Z" />
                            <path d="M7 13v3c0 .55.45 1 1 1h3c.27 0 .52-.11.71-.29l9-9a.996.996 0 0 0 0-1.41l-3-3a.996.996 0 0 0-1.41 0l-9.01 8.99A1 1 0 0 0 7 13Zm10-7.59L18.59 7 17.5 8.09 15.91 6.5l1.09-1.09ZM9 13.41l5.5-5.5 1.59 1.59-5.5 5.5H9v-1.59Z" />
                          </svg>
                        </button>

                        <button
                          onClick={() => handleDelete(product.id)}
                          className="
                            bg-red-600 hover:bg-red-700
                            text-white
                            w-9 h-9
                            rounded
                            flex items-center justify-center
                            cursor-pointer
                            transition
                          "
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M17 6V4c0-1.1-.9-2-2-2H9c-1.1 0-2 .9-2 2v2H2v2h2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8h2V6h-3ZM9 4h6v2H9V4Zm9 16H6V8h12v12Z" />
                            <path d="M9 10h2v8H9v-8Zm4 0h2v8h-2v-8Z" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div
            className="
              bg-white dark:bg-gray-900
              border border-gray-200 dark:border-gray-800
              w-full max-w-md
              p-5 sm:p-6
              rounded-xl
              shadow-xl
              max-h-[90vh]
              overflow-y-auto
            "
          >
            <h2 className="text-xl font-bold mb-5 text-gray-800 dark:text-gray-100">
              {isEdit ? "Edit Product" : "Add Product"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm mb-2 text-gray-500 dark:text-gray-400">
                  Name
                </label>

                <input
                  placeholder="Name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value,
                    })
                  }
                  className="
                    border border-gray-300 dark:border-gray-700
                    bg-white dark:bg-gray-800
                    text-gray-800 dark:text-gray-100
                    placeholder-gray-400
                    w-full
                    p-2.5
                    rounded-lg
                    outline-none
                    focus:ring-2 focus:ring-blue-400
                  "
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-500 dark:text-gray-400">
                  Price
                </label>

                <input
                  type="number"
                  min="0"
                  placeholder="Price"
                  value={form.price}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      price: Number(e.target.value),
                    })
                  }
                  className="
                    border border-gray-300 dark:border-gray-700
                    bg-white dark:bg-gray-800
                    text-gray-800 dark:text-gray-100
                    w-full
                    p-2.5
                    rounded-lg
                    outline-none
                    focus:ring-2 focus:ring-blue-400
                  "
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-500 dark:text-gray-400">
                  Stock
                </label>

                <input
                  type="number"
                  min="0"
                  placeholder="Stock"
                  value={form.stock}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      stock: Number(e.target.value),
                    })
                  }
                  className="
                    border border-gray-300 dark:border-gray-700
                    bg-white dark:bg-gray-800
                    text-gray-800 dark:text-gray-100
                    w-full
                    p-2.5
                    rounded-lg
                    outline-none
                    focus:ring-2 focus:ring-blue-400
                  "
                />
              </div>

              <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setValidationError("");
                  }}
                  className="
                    w-full sm:w-24
                    px-4 py-2
                    border border-gray-300 dark:border-gray-700
                    text-gray-700 dark:text-gray-200
                    rounded-lg
                    cursor-pointer
                    hover:bg-gray-100 dark:hover:bg-gray-800
                    transition
                  "
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="
                    w-full sm:w-24
                    bg-blue-600 hover:bg-blue-700
                    text-white
                    px-4 py-2
                    rounded-lg
                    cursor-pointer
                    transition
                  "
                >
                  {isEdit ? "Update" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {validationError && (
        <div className="fixed inset-0 z-60 bg-black/50 flex items-center justify-center p-4">
          <div
            className="
              w-full max-w-sm
              bg-white dark:bg-gray-900
              border border-gray-200 dark:border-gray-800
              rounded-xl
              shadow-2xl
              p-6
            "
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2Zm1 15h-2v-2h2Zm0-4h-2V7h2Z" />
                </svg>
              </div>

              <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">
                Invalid Product
              </h3>
            </div>

            <div className="text-sm text-gray-600 dark:text-gray-300 whitespace-pre-line mb-6">
              {validationError}
            </div>

            <button
              onClick={() => setValidationError("")}
              className="
                w-full
                bg-blue-600 hover:bg-blue-700
                text-white
                py-2.5
                rounded-lg
                cursor-pointer
                transition
              "
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
