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

  const loadUser = async () => {
    const res = await fetch("/api/user");
    const data = await res.json();
    setRole(data.role);
  };

  const [form, setForm] = useState({
    id: 0,
    code: "",
    name: "",
    price: 0,
    stock: 0,
  });

  const loadProducts = async () => {
    try {
      const res = await fetch("/api/products");

      if (!res.ok) {
        setProducts([]);
        return;
      }

      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      setProducts([]);
    }
  };

  useEffect(() => {
    loadUser();
    loadProducts();
  }, []);

  const openAdd = () => {
    setIsEdit(false);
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
    setForm(p);
    setOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await fetch("/api/products", {
      method: isEdit ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    setOpen(false);
    loadProducts();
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
    <div className="w-[1000px] p-6 text-gray-500">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Products</h1>

        {role !== "admin" && (
          <button
            onClick={openAdd}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow cursor-pointer"
          >
            + Add Product
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-4">Code</th>
              <th className="text-left p-4">Name</th>
              <th className="text-left p-4">Price</th>
              <th className="text-left p-4">Stock</th>
              <th className="text-left p-4">Buyer ID</th>
              {role !== "admin" && <th className="text-center p-4">Action</th>}
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t hover:bg-gray-50">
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
                        className="bg-yellow-500 text-white p-1 rounded cursor-pointer hover:bg-yellow-600 transition w-9 h-9 flex items-center justify-center"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={24}
                          height={24}
                          fill={"currentColor"}
                          viewBox={"0 0 24 24"}
                        >
                          <path d="M5 21h14c1.1 0 2-.9 2-2v-7h-2v7H5V5h7V3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2"></path>
                          <path d="M7 13v3c0 .55.45 1 1 1h3c.27 0 .52-.11.71-.29l9-9a.996.996 0 0 0 0-1.41l-3-3a.996.996 0 0 0-1.41 0l-9.01 8.99A1 1 0 0 0 7 13m10-7.59L18.59 7 17.5 8.09 15.91 6.5zm-8 8 5.5-5.5 1.59 1.59-5.5 5.5H9z"></path>
                        </svg>
                      </button>

                      <button
                        onClick={() => handleDelete(product.id)}
                        className="bg-red-600 text-white p-1 rounded cursor-pointer hover:bg-red-700 transition w-9 h-9 flex items-center justify-center"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={24}
                          height={24}
                          fill={"currentColor"}
                          viewBox={"0 0 24 24"}
                        >
                          <path d="M17 6V4c0-1.1-.9-2-2-2H9c-1.1 0-2 .9-2 2v2H2v2h2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8h2V6zM9 4h6v2H9zM6 20V8h12v12z"></path>
                          <path d="M9 10h2v8H9zm4 0h2v8h-2z"></path>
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

      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white w-[420px] p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold mb-4">
              {isEdit ? "Edit Product" : "Add Product"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              <span className="text-sm text-gray-500">Name</span>
              <input
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="border w-full p-2 rounded"
                required
              />

              <span className="text-sm text-gray-500">Price</span>
              <input
                type="number"
                placeholder="Price"
                value={form.price}
                onChange={(e) =>
                  setForm({
                    ...form,
                    price: Number(e.target.value),
                  })
                }
                className="border w-full p-2 rounded"
                required
              />

              <span className="text-sm text-gray-500">Stock</span>
              <input
                type="number"
                placeholder="Stock"
                value={form.stock}
                onChange={(e) =>
                  setForm({
                    ...form,
                    stock: Number(e.target.value),
                  })
                }
                className="border w-full p-2 rounded"
                required
              />

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 border rounded cursor-pointer w-20 text-center"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer w-20 text-center"
                >
                  {isEdit ? "Update" : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
