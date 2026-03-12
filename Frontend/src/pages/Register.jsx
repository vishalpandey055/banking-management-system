import { useState } from "react";
import { registerUser } from "../services/authService";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submit = async (e) => {

    e.preventDefault();

    try {

      await registerUser(form);

      alert("Registration successful");

      navigate("/login");

    } catch {

      alert("Registration failed");

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-black">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8">

        {/* TITLE */}
        <div className="text-center mb-8">

          <h2 className="text-3xl font-bold text-gray-800">
            Create Account
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Join our secure banking platform
          </p>

        </div>

        <form onSubmit={submit} className="space-y-5">

          {/* NAME */}
          <div className="relative">

            <FaUser className="absolute top-4 left-3 text-gray-400" />

            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-3 
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />

          </div>

          {/* EMAIL */}
          <div className="relative">

            <FaEnvelope className="absolute top-4 left-3 text-gray-400" />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-3 
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />

          </div>

          {/* PASSWORD */}
          <div className="relative">

            <FaLock className="absolute top-4 left-3 text-gray-400" />

            <input
              type="password"
              name="password"
              placeholder="Create Password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-3 
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />

          </div>

          {/* REGISTER BUTTON */}
          <button
            className="w-full py-3 rounded-lg text-white font-semibold 
            bg-gradient-to-r from-green-500 to-emerald-700
            hover:from-green-600 hover:to-emerald-800
            transition duration-300 transform hover:scale-[1.02] shadow-md"
          >
            Create Account
          </button>

        </form>

        {/* LOGIN LINK */}
        <p className="text-center text-sm text-gray-600 mt-6">

          Already have an account?

          <Link
            to="/login"
            className="text-blue-600 font-semibold ml-1 hover:underline"
          >
            Login
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Register;