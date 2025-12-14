import React, { useState } from "react";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    message: ""
  });
  const [status, setStatus] = useState({ type: null, message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const validateForm = () => {
    if (!formData.name.trim()) return "Name is required";
    if (!formData.email.match(/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/)) return "Invalid email address";
    if (!formData.phoneNumber) return "Phone number is required";
    if (!formData.message.trim()) return "Message is required";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const validationError = validateForm();
    if (validationError) {
      setStatus({ type: "error", message: validationError });
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          phoneNumber: formData.phoneNumber
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setStatus({ type: "success", message: data.message });
        setFormData({ name: "", email: "", phoneNumber: "", message: "" });
      } else {
        setStatus({ type: "error", message: data.message || "Submission failed" });
      }
    } catch (error) {
      setStatus({ type: "error", message: "Network error. Please try again." });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setStatus({ type: null, message: "" }), 5000);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Contact Us
      </h1>
      
      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        <div>
          <label htmlFor="name" className="block text-lg text-gray-700 mb-2">
            Your Name 
          </label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={handleChange}
            autoComplete="name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brandColor focus:border-brandColor transition-all"
            aria-describedby="name-error"
            placeholder="Your name.."
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-lg text-gray-700 mb-2">
            Your Email
          </label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brandColor focus:border-brandColor transition-all"
            aria-describedby="email-error"
            placeholder="Your email.."
          />
        </div>

        <div>
          <label className="block text-lg text-gray-700 mb-2">
            Phone Number
          </label>
          <PhoneInput
            international
            defaultCountry="XK"
            value={formData.phoneNumber}
            onChange={(value) => setFormData({ ...formData, phoneNumber: value })}
            className="border border-gray-300 rounded-lg p-2 hover:border-brandColor focus:ring-2 focus:ring-brandColor"
            inputProps={{
              className: "w-full px-4 py-2 rounded-lg",
              id: "phone",
              autoComplete: "tel"
            }}
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-lg text-gray-700 mb-2">
            Your Message
          </label>
          <textarea
            id="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brandColor focus:border-brandColor transition-all"
            aria-describedby="message-error"
            placeholder="Write something.." 
          ></textarea>
        </div>

        <button
  type="submit"
  disabled={isSubmitting}
  className={`w-full py-3 font-semibold text-white rounded-lg transition-all ${
    isSubmitting 
      ? "bg-[#7a2123] cursor-not-allowed"  // Disabled state with color #7a2123
      : "bg-[#7a2123] hover:bg-[#7a2123] dark:hover:bg-[#7a2123]"
  } focus:outline-none focus:ring-2 focus:ring-[#7a2123] focus:ring-offset-2`}
>
  {isSubmitting ? "Sending..." : "Send Message"}
</button>
      </form>

      {status.message && (
        <div
          className={`mt-4 p-3 rounded-lg text-center ${
            status.type === "error" 
              ? "bg-red-100 text-red-700" 
              : "bg-green-100 text-green-700"
          }`}
          role="alert"
        >
          {status.message}
        </div>
      )}
    </div>
  );
}

export default ContactForm;