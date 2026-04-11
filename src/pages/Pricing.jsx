import React, { useEffect } from "react";
import { FaArrowLeft, FaCheck } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ServerUrl } from "../App";
import Navbar from "../components/Navbar";
import { motion } from "motion/react";

const Pricing = () => {
  const navigate = useNavigate();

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

  const handlePayment = async (plan) => {
    try {
      const { data } = await axios.post(
        ServerUrl + "/api/payment/create-order",
        { amount: plan.price, planName: plan.name },
        { withCredentials: true }
      );
  
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY,
        amount: plan.price * 100,
        currency: "INR",
        name: "Interview AI",
        description: `${plan.name} Plan`,
        order_id: data.orderId,
  
        handler: async function (response) {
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
    <div className="min-h-screen bg-bg transition-colors duration-500">
      <Navbar />

      <div className="py-16 px-6 relative overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/10 blur-[100px] rounded-full" />

        <div className="max-w-[90%] mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl font-black text-text-main mb-6 tracking-tight">
              Invest in Your <span className="text-primary">Future</span>
            </h1>
            <p className="text-text-muted text-lg max-w-2xl mx-auto font-medium">
              Choose the perfect plan to accelerate your interview preparation and land your dream job.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className={`flex flex-col rounded-[32px] p-8 border transition-all duration-300 relative overflow-hidden ${
                  plan.highlight 
                    ? "bg-surface border-primary shadow-[0_20px_50px_-15px_rgba(16,185,129,0.2)] scale-105 z-10" 
                    : "bg-surface border-border shadow-sm hover:shadow-md"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute top-0 right-0 bg-primary text-white text-[10px] uppercase font-black px-4 py-1.5 rounded-bl-2xl">
                    Most Popular
                  </div>
                )}

                <h2 className="text-2xl font-bold text-text-main mb-2">
                  {plan.name}
                </h2>
                
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-black text-text-main">₹{plan.price}</span>
                  <span className="text-text-muted font-medium text-sm">/{plan.duration}</span>
                </div>

                <p className="text-text-muted text-sm mb-8 leading-relaxed font-medium">
                  {plan.description}
                </p>

                <div className="space-y-4 mb-10 flex-1">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${plan.highlight ? "bg-primary/20 text-primary" : "bg-border text-text-muted"}`}>
                        <FaCheck size={10} />
                      </div>
                      <span className="text-sm font-semibold text-text-main/80">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handlePayment(plan)}
                  className={`w-full py-4 rounded-2xl font-bold text-md transition-all ${
                    plan.highlight 
                      ? "bg-primary text-white shadow-lg shadow-primary/30" 
                      : "bg-text-main text-surface hover:bg-primary"
                  }`}
                >
                  {plan.highlight ? "Unlock Pro Now" : "Get Started"}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;