"use client";

import { useState } from "react";
import "react-phone-number-input/style.css";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import { EnvelopeIcon, PhoneIcon } from "@heroicons/react/24/outline";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    description: "",
  });

  // errors per field: { name: '', email: '', ... }
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    description: "",
  });

  const [modal, setModal] = useState({ type: "", isOpen: false });

  // basic email regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // validate single field and return error message (or empty string)
  const validateField = (name, value) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Please enter your name.";
        if (value.trim().length < 2)
          return "Name must be at least 2 characters.";
        return "";
      case "email":
        if (!value.trim()) return "Please enter your email.";
        if (!emailRegex.test(value.trim()))
          return "Please enter a valid email address.";
        return "";
      case "company":
        if (!value.trim()) return "Please enter your company name.";
        return "";
      case "phone":
        if (!value) return "Please enter your phone number.";
        // isValidPhoneNumber expects E.164 formatted number or similar
        if (!isValidPhoneNumber(value))
          return "Please enter a valid phone number.";
        return "";
      case "description":
        if (!value.trim()) return "Please enter a description.";
        if (value.trim().length < 10)
          return "Description must be at least 10 characters.";
        return "";
      default:
        return "";
    }
  };

  // validate all fields and return errors object
  const validateAll = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      newErrors[key] = validateField(key, formData[key]);
    });
    setErrors(newErrors);
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // validate as user types (live feedback)
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handlePhoneChange = (phone) => {
    setFormData((prev) => ({ ...prev, phone }));
    setErrors((prev) => ({ ...prev, phone: validateField("phone", phone) }));
  };

  const handleSendClick = () => {
    console.log("Submitting form:", formData); // debug
    const newErrors = validateAll();
    const hasError = Object.values(newErrors).some((msg) => msg);

    if (hasError) {
      // show modal that tells user to fix fields (also inline messages appear)
      setModal({ type: "error", isOpen: true });
      return;
    }

    // if everything OK -> success
    setModal({ type: "success", isOpen: true });
  };

  const handleCloseModal = () => {
    setModal({ type: "", isOpen: false });
    if (modal.type === "success") {
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        description: "",
      });
      setErrors({
        name: "",
        email: "",
        company: "",
        phone: "",
        description: "",
      });
    }
  };

  // helper to apply error styles
  const inputClass =
    "px-4 py-2 border-2 rounded-lg focus:outline-none transition";
  const normalBorder = "border-gray-300 focus:border-secondary";
  const errorBorder = "border-red-500 focus:border-red-500";

  return (
    <div className="mx-auto max-w-7xl px-8 2xl:max-w-screen-2xl mb-7">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Map and contact info */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 flex items-center justify-center">
            <iframe
              src="https://www.google.com/maps?q=33.30152507947668,44.323002076303075&z=17&output=embed"
              style={{ border: 0, width: "100%", height: "500px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="object-cover rounded-lg"
              title="Google Map Location"
            ></iframe>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {[
              {
                icon: EnvelopeIcon,
                label: "Contact us at",
                value: "info@endlessbuilding.org",
              },
              {
                icon: EnvelopeIcon,
                label: "Contact us at",
                value: "mahmoud@endlessbuilding.org",
              },
              { icon: PhoneIcon, label: "Whatsapp", value: "0096598577445" },
              { icon: PhoneIcon, label: "Whatsapp", value: "009647755999989" },
            ].map((item, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="bg-secondary w-12 h-12 rounded-full flex items-center justify-center p-3">
                  <item.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-lg text-textspan mb-1">{item.label}</p>
                  <p className="text-sm font-semibold">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="flex-1 flex flex-col" style={{ minHeight: "500px" }}>
          <div className="flex flex-col h-full">
            <p className="text-secondary mb-4 text-2xl font-bold">Contact Us</p>
            <p className="mb-4 text-2xl font-bold">Let's Connect!</p>
            <p className="mb-6 text-sm">
              Let's connect and bring your vision to life. Fill out the form
              below to get in touch with us.
            </p>

            {/* Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label className="text-lg font-medium mb-2">Name</label>
                <input
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  className={`${inputClass} ${
                    errors.name ? errorBorder : normalBorder
                  }`}
                />
                {errors.name && (
                  <p className="text-red-600 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              <div className="flex flex-col">
                <label className="text-lg font-medium mb-2">Email</label>
                <input
                  name="email"
                  type="text"
                  value={formData.email}
                  onChange={handleChange}
                  className={`${inputClass} ${
                    errors.email ? errorBorder : normalBorder
                  }`}
                />
                {errors.email && (
                  <p className="text-red-600 text-sm mt-1">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="flex flex-col">
                <label className="text-lg font-medium mb-2">Company Name</label>
                <input
                  name="company"
                  type="text"
                  value={formData.company}
                  onChange={handleChange}
                  className={`${inputClass} ${
                    errors.company ? errorBorder : normalBorder
                  }`}
                />
                {errors.company && (
                  <p className="text-red-600 text-sm mt-1">{errors.company}</p>
                )}
              </div>

              <div className="flex flex-col">
                <label className="text-lg font-medium mb-2">Number</label>
                <PhoneInput
                  defaultCountry="US"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  className={`${inputClass} ${
                    errors.phone ? errorBorder : normalBorder
                  } w-full`}
                />
                {errors.phone && (
                  <p className="text-red-600 text-sm mt-1">{errors.phone}</p>
                )}
              </div>
            </div>

            <div className="flex flex-col mt-4">
              <label className="text-lg font-medium mb-2">Description</label>
              <textarea
                name="description"
                rows="6"
                value={formData.description}
                onChange={handleChange}
                className={`${inputClass} ${
                  errors.description ? errorBorder : normalBorder
                }`}
              />
              {errors.description && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.description}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleSendClick}
              className="w-32 py-2 px-3 rounded-md bg-main text-base text-white hover:bg-secondary transition mt-6"
            >
              Send
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modal.isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[90vw] md:w-[590px]">
            <div className="flex justify-end">
              <button
                onClick={handleCloseModal}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {modal.type === "success" ? (
              <div className="flex flex-col items-center">
                <img
                  src="/images/mailsent.png"
                  alt="Thank You"
                  className="w-32 h-auto mb-4"
                />
                <p className="text-xl font-extrabold mb-2">Thank You</p>
                <p className="text-lg">Your message has been sent</p>
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-xl font-bold text-red-600 mb-2">
                  Please fix the highlighted fields.
                </p>
                <p className="text-sm text-gray-600">
                  All inputs must be valid before submitting.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
