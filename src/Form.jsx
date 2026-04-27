import { useState } from "react";

export default function Form() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    check: false,
  });

  const [errors, setErrors] = useState({});

  const validate = (name, value) => {
    let error = "";

    if (name === "name") {
      if (!value) error = "Name is required";
      else if (value.length < 3) error = "Min 3 characters";
    }

    if (name === "email") {
      if (!value) error = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(value)) error = "Enter valid email";
    }

    if (name === "password") {
      if (!value) error = "Password required";
      else if (value.length < 6) error = "Min 6 characters";
    }

    if (name === "confirmPassword") {
      if (value !== form.password) error = "Passwords do not match";
    }

    if (name === "check") {
      if (!value) error = "You must agree";
    }

    return error;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;

    setForm({ ...form, [name]: val });

    const error = validate(name, val);
    setErrors({ ...errors, [name]: error });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};
    Object.keys(form).forEach((key) => {
      newErrors[key] = validate(key, form[key]);
    });

    setErrors(newErrors);

    const hasError = Object.values(newErrors).some((e) => e);

    if (!hasError) {
      alert("Registration Successful ✅");
    }
  };

  const isDisabled =
    Object.values(errors).some((e) => e) ||
    !form.name ||
    !form.email ||
    !form.password ||
    !form.confirmPassword ||
    !form.check;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <form
        onSubmit={handleSubmit}
        className="backdrop-blur-lg bg-white/20 border border-white/30 shadow-2xl rounded-2xl p-8 w-[350px] text-white"
      >
        <h2 className="text-2xl font-bold text-center mb-6 tracking-wide">
          Create Account ✨
        </h2>

        {/* NAME */}
        <div>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className={`w-full p-3 rounded-lg bg-white/30 placeholder-white/70 focus:outline-none focus:ring-2 ${
              errors.name ? "ring-red-400" : "focus:ring-white"
            }`}
          />
          {errors.name && (
            <p className="text-red-300 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* EMAIL */}
        <div className="mt-4">
          <input
            type="text"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className={`w-full p-3 rounded-lg bg-white/30 placeholder-white/70 focus:outline-none focus:ring-2 ${
              errors.email ? "ring-red-400" : "focus:ring-white"
            }`}
          />
          {errors.email && (
            <p className="text-red-300 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* PASSWORD */}
        <div className="mt-4">
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className={`w-full p-3 rounded-lg bg-white/30 placeholder-white/70 focus:outline-none focus:ring-2 ${
              errors.password ? "ring-red-400" : "focus:ring-white"
            }`}
          />
          {errors.password && (
            <p className="text-red-300 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="mt-4">
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            className={`w-full p-3 rounded-lg bg-white/30 placeholder-white/70 focus:outline-none focus:ring-2 ${
              errors.confirmPassword ? "ring-red-400" : "focus:ring-white"
            }`}
          />
          {errors.confirmPassword && (
            <p className="text-red-300 text-sm mt-1">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        {/* CHECKBOX */}
        <div className="flex items-center mt-4 text-sm">
          <input
            type="checkbox"
            name="check"
            onChange={handleChange}
            className="mr-2 accent-pink-500"
          />
          <label>Accept Terms & Conditions</label>
        </div>
        {errors.check && <p className="text-red-300 text-sm">{errors.check}</p>}

        {/* BUTTON */}
        <button
          disabled={isDisabled}
          className={`w-full mt-6 p-3 rounded-lg font-semibold transition-all duration-300 ${
            isDisabled
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-black hover:bg-white hover:text-black"
          }`}
        >
          Register 🚀
        </button>
      </form>
    </div>
  );
}
