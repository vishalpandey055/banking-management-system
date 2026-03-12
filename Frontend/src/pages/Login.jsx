import { useState } from "react";
import { loginUser } from "../services/authService";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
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

      const res = await loginUser(form);

      localStorage.setItem("token", res.data.token);

      navigate("/dashboard");

    } catch (error) {

      console.error(error);
      alert("Login failed");

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-black">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8">

        {/* TITLE */}
        <div className="text-center mb-8">

          <h2 className="text-3xl font-bold text-gray-800">
            Welcome Back
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Login to your secure banking account
          </p>

        </div>

        <form onSubmit={submit} className="space-y-5">

          {/* EMAIL */}
          <div className="relative">

            <FaEnvelope className="absolute top-4 left-3 text-gray-400" />

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />

          </div>

          {/* PASSWORD */}
          <div className="relative">

            <FaLock className="absolute top-4 left-3 text-gray-400" />

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />

          </div>

          {/* FORGOT PASSWORD */}
          <div className="text-right text-sm">

            <a href="#" className="text-blue-600 hover:underline">
              Forgot Password?
            </a>

          </div>

          {/* LOGIN BUTTON */}
          <button
            className="w-full py-3 rounded-lg text-white font-semibold 
            bg-gradient-to-r from-blue-600 to-indigo-700
            hover:from-blue-700 hover:to-indigo-800
            transition duration-300 transform hover:scale-[1.02] shadow-md"
          >
            Login
          </button>

        </form>

        {/* REGISTER */}
        <p className="text-center text-sm text-gray-600 mt-6">

          Don't have an account?

          <Link
            to="/register"
            className="text-blue-600 font-semibold ml-1 hover:underline"
          >
            Register
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Login;