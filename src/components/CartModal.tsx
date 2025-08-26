"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

interface CartItem {
  id: number;
  name: string;
  qty: number;
}

interface CartModalProps {
  onClose: () => void;
}

export default function CartModal({ onClose }: CartModalProps) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  // Initial load va tablararo update
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    const parsedCart: CartItem[] = savedCart ? JSON.parse(savedCart) : [];
    setCart(parsedCart);

    const handleStorageChange = () => {
      const stored = localStorage.getItem("cart");
      const updated: CartItem[] = stored ? JSON.parse(stored) : [];
      setCart(updated);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Quantity update
  const updateQty = (id: number, delta: number) => {
    const newCart = cart.map((item) =>
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    );
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  // Zakaz berish
 const placeOrder = async () => {
  if (cart.length === 0) {
    toast.error("❌ Savat bo‘sh!");
    return;
  }
  if (!name.trim()) {
    toast.error("❌ Ismingizni kiriting!");
    return;
  }
  if (!phone.trim()) {
    toast.error("❌ Telefon raqamingizni kiriting!");
    return;
  }

  try {
    const res = await fetch("/api/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, cart }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Xatolik yuz berdi");

    toast.success("✅ Zakaz yuborildi adminga!");

    // Savatni tozalash
    localStorage.removeItem("cart");
    setCart([]);
    onClose();

    // Sahifani 1 martalik refresh qilish, toast ko‘rinishi uchun 200ms kutish
    setTimeout(() => {
      window.location.reload();
    }, 200);

  } catch (err: any) {
    toast.error(`❌ Xatolik: ${err.message}`);
  }
};



  // Yopish
  const handleClose = () => {
    onClose();
    setTimeout(() => {
      window.location.reload();
    }, 50);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white w-80 p-4 rounded-lg shadow-lg">
        <h2 className="font-bold text-lg mb-3">Savat</h2>

        {/* Ism va telefon */}
        <input
          type="text"
          placeholder="Ismingiz"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-2 px-2 py-1 border rounded"
        />
        <input
          type="text"
          placeholder="Telefon raqamingiz"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full mb-2 px-2 py-1 border rounded"
        />

        {cart.length > 0 ? (
          cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center mb-2"
            >
              <span>{item.name}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQty(item.id, -1)}
                  className="px-2 bg-gray-200 rounded"
                >
                  -
                </button>
                <span>{item.qty}</span>
                <button
                  onClick={() => updateQty(item.id, 1)}
                  className="px-2 bg-gray-200 rounded"
                >
                  +
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500">Savat bo‘sh</p>
        )}

        <button
          onClick={placeOrder}
          className="mt-3 w-full bg-orange-500 text-white py-2 rounded disabled:bg-gray-400"
        >
          Zakaz berish
        </button>
        <button
          onClick={handleClose}
          className="mt-2 w-full text-gray-500 hover:text-gray-700"
        >
          Yopish
        </button>
      </div>
    </div>
  );
}