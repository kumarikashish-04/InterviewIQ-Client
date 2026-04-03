import React, { useEffect } from "react";
import { FaArrowLeft, FaCheck } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ServerUrl } from "../App"; // ✅ adjust path if needed


const Pricing = () => {
  const navigate = useNavigate();

  // 🔹 Load Razorpay script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const plans = [
    {
      name: "Beginner",
      price: 99,
      duration: "month",
      description: "For beginners getting started",
      features: [
        "5 Interview Sessions",
        "Basic Feedback",
        "Limited Analytics",
      ],
      highlight: false,
    },
    {
      name: "Pro",
      price: 299,
      duration: "month",
      description: "Best for serious preparation",
      features: [
        "Unlimited Interviews",
        "Detailed AI Feedback",
        "Performance Analytics",
        "Download Reports (PDF)",
      ],
      highlight: true,
    },
    {
      name: "Premium",
      price: 999,
      duration: "year",
      description: "Best value for long-term preparation",
      features: [
        "Unlimited Interviews (1 Year)",
        "All Pro Features Included",
        "Advanced AI Insights",
        "Priority Support",
        "Mock Interview Reports",
      ],
      highlight: false,
    },
  ];

  // 🔥 Payment Function
  const handlePayment = async (plan) => {
    console.log("Razorpay Key:", import.meta.env.VITE_RAZORPAY_KEY);
    try {
      // Step 1 — create order from backend
      const { data } = await axios.post(
        ServerUrl + "/api/payment/create-order",
        { amount: plan.price, planName: plan.name },
        { withCredentials: true }
      );
  
      // Step 2 — open Razorpay checkout
      const options = {
        
        key:  import.meta.env.VITE_RAZORPAY_KEY,       // your test key_id
        amount: plan.price * 100,
        currency: "INR",
        name: "Interview AI",
        description: `${plan.name} Plan`,
        order_id: data.orderId,           // ✅ from backend
  
        handler: async function (response) {
          // Step 3 — verify payment on backend
          const verify = await axios.post(
            ServerUrl + "/api/payment/verify",
            {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              plan: plan.name,
            },
            { withCredentials: true }
          );
  
          if (verify.data.success) {
            alert(`✅ Payment Successful! ${plan.name} Plan activated.`);
          } else {
            alert("❌ Payment verification failed.");
          }
        },
  
        prefill: {
          name: "Test User",
          email: "test@example.com",
        },
        theme: { color: "#10b981" },
      };
  
      const rzp = new window.Razorpay(options);
      rzp.open();
  
    } catch (error) {
      console.error("Payment error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50 py-16 px-6">

      {/* HEADER */}
      <div className="max-w-5xl mx-auto mb-12">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 p-3 rounded-full bg-white shadow hover:shadow-md transition"
        >
          <FaArrowLeft className="text-gray-600 hover:text-gray-800" />
        </button>

        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800">
            Pricing Plans
          </h1>
          <p className="text-gray-600 text-lg mt-2">
            Choose the plan that fits your preparation journey
          </p>
        </div>
      </div>

      {/* CARDS */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

        {plans.map((plan, index) => (
          <div
            key={index}
            className={`rounded-2xl p-6 shadow-lg transition transform hover:scale-105 
              ${plan.highlight ? "bg-emerald-600 text-white scale-105" : "bg-white"}`}
          >

            {/* BADGE */}
            {plan.duration === "year" && (
              <span className="inline-block mb-2 px-3 py-1 text-xs font-semibold bg-yellow-100 text-yellow-700 rounded-full">
                Best Value
              </span>
            )}

            {/* NAME */}
            <h2 className={`text-xl font-semibold mb-2 ${plan.highlight ? "text-white" : "text-gray-800"}`}>
              {plan.name}
            </h2>

            {/* PRICE */}
            <p className="text-3xl font-bold mb-2">
              ₹{plan.price}
              <span className="text-sm font-medium">
                {plan.duration === "year" ? " /year" : " /month"}
              </span>
            </p>

            {/* DESC */}
            <p className={`mb-6 ${plan.highlight ? "text-emerald-100" : "text-gray-500"}`}>
              {plan.description}
            </p>

            {/* FEATURES */}
            <ul className="space-y-3 mb-6">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2">
                  <FaCheck className={`${plan.highlight ? "text-white" : "text-emerald-500"}`} />
                  <span className={`${plan.highlight ? "text-white" : "text-gray-700"}`}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            {/* BUTTON */}
            <button
              onClick={() => handlePayment(plan)}
              className={`w-full py-3 rounded-xl font-semibold transition 
                ${plan.highlight 
                  ? "bg-white text-emerald-600 hover:bg-gray-100" 
                  : "bg-emerald-600 text-white hover:bg-emerald-700"
                }`}
            >
              {plan.highlight ? "Get Started" : "Choose Plan"}
            </button>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Pricing;