import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import { backend_url } from "../components/Network";
import { LoginContext } from "../context/LoginContext";
import { Mail, Phone, MapPin, Send, CheckCircle2, Lock, UserCheck } from "lucide-react";

const Contact = () => {
  const { user, isLoggedIn } = useContext(LoginContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Populate logged in email and name automatically only when signed in
  useEffect(() => {
    if (isLoggedIn) {
      let email = user?.email || Cookies.get("email") || "";
      let name = user?.name || Cookies.get("user_name") || "";

      if (!email) {
        const accessToken = Cookies.get("access_token");
        if (accessToken) {
          try {
            const decoded = jwtDecode(accessToken);
            if (decoded?.email) email = decoded.email;
          } catch (e) {}
        }
      }

      setFormData((prev) => ({
        ...prev,
        name: name || prev.name,
        email: email || prev.email
      }));
    }
  }, [user, isLoggedIn]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(`${backend_url}/enquiry`, formData);
      if (res.status === 200) {
        setSubmitted(true);
        setFormData((prev) => ({
          ...prev,
          message: ""
        }));
      } else {
        setError("Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error("Error submitting contact enquiry:", err);
      setError("Unable to submit enquiry. Please check your internet connection.");
    } finally {
      setLoading(false);
    }
  };

  const isEmailLocked = Boolean(isLoggedIn);

  return (
    <div className="bg-gray-50/50 min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-sm:mb-20">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-xs uppercase tracking-widest font-extrabold text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full">
          Customer Care
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-gray-950 mt-3 tracking-tight">
          Get in <span className="text-gray-900">Touch</span>
        </h1>
        <p className="mt-3 text-sm sm:text-base text-gray-500">
          Have a question about your order, custom batch inquiries, or feedback? We'd love to assist you.
        </p>
      </div>

      {/* Main Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Contact Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 flex-shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm mb-1">Design Studio & HQ</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                123 Fashion Street, T. Nagar<br />
                Chennai, Tamil Nadu, 600017
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 flex-shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm mb-1">Direct Support Line</h3>
              <p className="text-xs text-gray-500">+91 98765 43210</p>
              <span className="text-[10px] text-emerald-600 font-semibold mt-1 inline-block">Mon - Sat: 9:00 AM - 7:00 PM</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 flex-shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm mb-1">Electronic Mail</h3>
              <p className="text-xs text-gray-500">support@slingbagstore.com</p>
              <span className="text-[10px] text-gray-400 font-medium mt-1 inline-block">Response within 24 business hours</span>
            </div>
          </div>
        </div>

        {/* Contact Form Card */}
        <div className="lg:col-span-7 bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sm:p-10">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-xs font-semibold text-center">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 focus:border-black outline-none transition text-sm font-medium"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                    Email Address
                  </label>
                  {isEmailLocked && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full">
                      <Lock className="w-3 h-3 text-gray-500" />
                      <span>Logged-in Email</span>
                    </span>
                  )}
                </div>
                <div className="relative flex items-center">
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    readOnly={isEmailLocked}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className={`w-full px-4 py-3.5 rounded-2xl border text-sm font-medium outline-none transition ${
                      isEmailLocked
                        ? "bg-gray-100/80 border-gray-200 text-gray-600 cursor-not-allowed select-none"
                        : "bg-white border-gray-200 focus:border-black"
                    }`}
                  />
                  {isEmailLocked && (
                    <Lock className="w-4 h-4 text-gray-400 absolute right-4 pointer-events-none" />
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Your Message / Inquiry
                </label>
                <textarea
                  required
                  rows="4"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you need help with..."
                  className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 focus:border-black outline-none transition text-sm font-medium resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-black text-white font-bold py-4 rounded-2xl hover:bg-gray-800 transition-all duration-200 shadow-md hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 text-sm uppercase tracking-wider"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="text-center py-12">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-extrabold text-gray-950">
                Message Received!
              </h2>
              <p className="mt-2 text-sm text-gray-500 max-w-xs mx-auto">
                Thank you for reaching out. Our support team has logged your inquiry and will follow up shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 text-xs font-bold uppercase tracking-wider text-black underline underline-offset-4"
              >
                Send Another Message
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Contact;
