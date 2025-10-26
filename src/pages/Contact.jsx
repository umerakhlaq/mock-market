import { useState } from "react";
import emailjs from "emailjs-com";
import { Mail, User, MessageSquare } from "lucide-react";
import Footer from "../components/Footer";

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        emailjs.send(
            import.meta.env.VITE_EMAILJS_SERVICE_ID,
            import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
            form,
            import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        ).then(
            (result) => {
                alert("✅ Message sent successfully!");
                setForm({ name: "", email: "", message: "" });
            },
            (error) => {
                console.error(error.text);
                alert("❌ Failed to send message. Please try again!");
            }
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 flex    items-center justify-center px-4 py-10">
            <div className="bg-white/70 backdrop-blur-xl shadow-2xl rounded-2xl p-10 w-full max-w-lg border border-white/50">
                <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-2">
                    Get in Touch 💬
                </h1>
                <p className="text-center text-gray-500 mb-8">
                    We’d love to hear from you. Fill out the form below!
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="text-gray-700 font-medium mb-1 block">Name</label>
                        <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500 bg-white">
                            <User className="w-5 h-5 text-gray-400 mr-2" />
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                value={form.name}
                                onChange={handleChange}
                                required
                                className="w-full outline-none bg-transparent text-gray-700 placeholder-gray-400"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-gray-700 font-medium mb-1 block">Email</label>
                        <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500 bg-white">
                            <Mail className="w-5 h-5 text-gray-400 mr-2" />
                            <input
                                type="email"
                                name="email"
                                placeholder="you@example.com"
                                value={form.email}
                                onChange={handleChange}
                                required
                                className="w-full outline-none bg-transparent text-gray-700 placeholder-gray-400"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-gray-700 font-medium mb-1 block">Message</label>
                        <div className="flex items-start border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500 bg-white">
                            <MessageSquare className="w-5 h-5 text-gray-400 mr-2 mt-1" />
                            <textarea
                                name="message"
                                placeholder="Your Message..."
                                value={form.message}
                                onChange={handleChange}
                                required
                                className="w-full outline-none bg-transparent text-gray-700 placeholder-gray-400 h-32 resize-none"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold text-lg shadow-md hover:shadow-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
                    >
                        Send Message 🚀
                    </button>
                </form>
            </div>
         
        </div>
    );
}
