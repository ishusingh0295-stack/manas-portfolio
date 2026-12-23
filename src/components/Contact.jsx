import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Phone,
  Twitter,
  Github,
  Linkedin,
  X,
  CheckCircle,
  AlertCircle,
  Globe,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const formRef = useRef();

  // EmailJS configuration from environment variables
  const SERVICE_ID =
    import.meta.env.VITE_EMAILJS_SERVICE_ID || "your_service_id";
  const TEMPLATE_ID =
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "your_template_id";
  const PUBLIC_KEY =
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "your_public_key";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // EmailJS send function - removed the template message structure
      const result = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          fullName: formData.fullName,
          email: formData.email,
          message: formData.message,
        },
        PUBLIC_KEY
      );

      console.log("EmailJS Result:", result);

      if (result.status === 200) {
        setSubmitStatus({
          type: "success",
          message: "Message sent successfully! We'll get back to you soon.",
        });
        setFormData({
          fullName: "",
          email: "",
          message: "",
        });
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      setSubmitStatus({
        type: "error",
        message:
          "Failed to send message. Please try again or contact us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Auto-hide success message after 5 seconds, error messages stay until manually closed
  useEffect(() => {
    if (submitStatus?.type === "success") {
      const timer = setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [submitStatus]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  const cardVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        delay: 0.2,
      },
    },
  };

  // Notification variants
  const notificationVariants = {
    hidden: { x: 300, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25,
      },
    },
    exit: {
      x: 300,
      opacity: 0,
      transition: {
        duration: 0.3,
      },
    },
  };

  // Contact information with links - FIXED URLs
  const contactInfo = [
    {
      icon: Mail,
      text: "manvinderdhillon5@gmail.com",
      href: "mailto:manvinderdhillon5@gmail.com",
      color: "#fc441b",
    },
    {
      icon: Linkedin,
      text: "LinkedIn",
      href: "https://www.linkedin.com/in/manvinder-singh-dhillon-337a75328/",
      color: "#fc441b",
    },
    {
      icon: Github,
      text: "GitHub",
      href: "https://github.com/manvinderdhillon5-arch",
      color: "#fc441b",
    },
    {
      icon: Globe,
      text: "iotsolvez.xyz",
      href: "https://iotsolvez.xyz",
      color: "#fc441b",
    },
  ];

  return (
    <section id="Contact" className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-10">
      <div className="w-full max-w-6xl">
        <motion.h2
          className="text-3xl md:text-4xl lg:text-[2.6rem] mb-12 select-none font-semibold tracking-wide capitalize leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Have An Awesome Project
          <br />
          Idea? <span className="text-[#fc441b]">Let's Discuss</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Side - Form */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <motion.div variants={itemVariants}>
                <label
                  htmlFor="fullName"
                  className="block text-sm text-[#1a1a1a] mb-2"
                >
                  Full name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`w-full bg-transparent border-b-2 ${
                    errors.fullName ? "border-red-500" : "border-[#1a1a1a]"
                  } py-2 px-0 text-[#1a1a1a] focus:outline-none focus:border-[#fc441b] transition-colors`}
                  placeholder=""
                />
                {errors.fullName && (
                  <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                )}
              </motion.div>

              <motion.div variants={itemVariants}>
                <label
                  htmlFor="email"
                  className="block text-sm text-[#1a1a1a] mb-2"
                >
                  Email address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full bg-transparent border-b-2 ${
                    errors.email ? "border-red-500" : "border-[#1a1a1a]"
                  } py-2 px-0 text-[#1a1a1a] focus:outline-none focus:border-[#fc441b] transition-colors`}
                  placeholder=""
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </motion.div>

              <motion.div variants={itemVariants}>
                <label
                  htmlFor="message"
                  className="block text-sm text-[#1a1a1a] mb-2"
                >
                  Messages
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className={`w-full bg-transparent border-b-2 ${
                    errors.message ? "border-red-500" : "border-[#1a1a1a]"
                  } py-2 px-0 text-[#1a1a1a] focus:outline-none focus:border-[#fc441b] transition-colors resize-none`}
                  placeholder=""
                />
                {errors.message && (
                  <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                )}
              </motion.div>

              <motion.div variants={itemVariants}>
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#1a1a1a] text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-[#2a2a2a] hover:shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Submit"}
                </motion.button>
              </motion.div>
            </form>
          </motion.div>

          {/* Right Side - Contact Info Card */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            <div className="rounded-3xl bg-[#d0c9bb] p-2 overflow-hidden select-none">
              <div className="text-center p-8 overflow-hidden relative mb-5 rounded-3xl bg-[#1a1a1a]">
                <h2 className="text-white text-xl font-semibold mb-1">
                  Get in touch with us!
                </h2>
                <p className="text-white text-lg">Let's talk!</p>
                {/* Corner Accents */}
                <div className="absolute top-4 left-4 w-3 h-3 bg-[#fc441b] rounded-full"></div>
                <div className="absolute top-4 right-4 w-3 h-3 bg-[#fc441b] rounded-full"></div>
                <div className="absolute bottom-4 left-4 w-3 h-3 bg-[#fc441b] rounded-full"></div>
                <div className="absolute bottom-4 right-4 w-3 h-3 bg-[#fc441b] rounded-full"></div>
              </div>

              <div className="space-y-6 px-6 pb-3">
                {contactInfo.map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-4 cursor-pointer group"
                  >
                    <div className="w-10 h-10 bg-[#1a1a1a] rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-[#2a2a2a] transition-colors">
                      <item.icon
                        className="w-5 h-5"
                        style={{ color: item.color }}
                      />
                    </div>
                    <span className="text-black text-sm">{item.text}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Modern Notification Popup */}
      <AnimatePresence>
        {submitStatus && (
          <motion.div
            variants={notificationVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-4 right-4 z-50 max-w-sm w-full"
          >
            <div
              className={`p-4 rounded-xl shadow-lg border ${
                submitStatus.type === "success"
                  ? "bg-green-50 border-green-200"
                  : "bg-red-50 border-red-200"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex-shrink-0 ${
                    submitStatus.type === "success"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {submitStatus.type === "success" ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <AlertCircle className="w-5 h-5" />
                  )}
                </div>
                <div className="flex-1">
                  <p
                    className={`text-sm font-medium ${
                      submitStatus.type === "success"
                        ? "text-green-800"
                        : "text-red-800"
                    }`}
                  >
                    {submitStatus.type === "success"
                      ? "Success!"
                      : "Oops! Error"}
                  </p>
                  <p
                    className={`text-sm mt-1 ${
                      submitStatus.type === "success"
                        ? "text-green-700"
                        : "text-red-700"
                    }`}
                  >
                    {submitStatus.message}
                  </p>
                </div>
                <button
                  onClick={() => setSubmitStatus(null)}
                  className={`flex-shrink-0 rounded-full p-1 hover:bg-opacity-20 transition-colors ${
                    submitStatus.type === "success"
                      ? "text-green-600 hover:bg-green-200"
                      : "text-red-600 hover:bg-red-200"
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Progress bar for auto-dismiss - only for success messages */}
              {submitStatus.type === "success" && (
                <motion.div
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: 5, ease: "linear" }}
                  className="h-1 bg-green-300 rounded-full mt-2"
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;