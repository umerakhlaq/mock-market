import { useState } from "react";
import { useCart } from "../contexts/CartContext";
import { CreditCard, MapPin, User } from "lucide-react";

export default function CheckoutPage() {
  const { cartItems, clearCart } = useCart();
  const [form, setForm] = useState({ name: "", email: "", address: "" });

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 4.99;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Order placed successfully!");
    clearCart();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100 py-10 px-6">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">Checkout 🛍️</h1>
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit} className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-xl space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
            <User className="text-blue-600" /> Shipping Details
          </h2>
          <input type="text" name="name" placeholder="Full Name" className="border rounded-lg p-3 w-full" required />
          <input type="email" name="email" placeholder="Email" className="border rounded-lg p-3 w-full" required />
          <textarea name="address" placeholder="Complete Address" className="border rounded-lg p-3 w-full" required />
          <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2 pt-4 border-t">
            <CreditCard className="text-blue-600" /> Payment Method
          </h2>
          <div className="flex gap-2 items-center">
            <input type="radio" defaultChecked /> <span>Cash on Delivery (COD)</span>
          </div>
          <button type="submit" className="mt-4 w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 font-semibold">
            Confirm Order
          </button>
        </form>

        <div className="bg-white p-6 rounded-2xl shadow-xl h-fit">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <MapPin className="text-blue-600" /> Order Summary
          </h2>
          {cartItems.map((item) => (
            <div key={item.id} className="flex justify-between border-b py-2">
              <span>{item.title}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="flex justify-between mt-3 text-gray-600">
            <span>Shipping</span>
            <span>${shipping}</span>
          </div>
          <div className="flex justify-between mt-2 font-semibold text-gray-900">
            <span>Total</span>
            <span>${(total + shipping).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
