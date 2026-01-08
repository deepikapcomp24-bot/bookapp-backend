import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    place: "",
    age: "",
    email: "",
    phone: "",
    education: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await API.post("/auth/register", formData);
      alert("Account created successfully");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f6efe7] px-4">
      {/* Card */}
      <div
        className="w-full max-w-lg rounded-3xl bg-[#fdfaf7]
                   px-10 py-12
                   shadow-[0_20px_40px_rgba(0,0,0,0.08)]"
      >
        {/* Heading */}
        <h2 className="text-center text-3xl font-serif text-[#3a2f2a]">
          Create Your Account
        </h2>
        <p className="mt-2 text-center text-sm text-[#7a6a5f]">
          Join the modern reading library
        </p>

        {/* Divider */}
        <div className="my-6 h-px bg-[#d6c6b6]" />

        {/* Error */}
        {error && (
          <p className="mb-4 text-center text-sm text-red-600 font-medium">
            {error}
          </p>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <input
            name="name"
            placeholder="Full name"
            onChange={handleChange}
            required
            className="col-span-2 input"
          />

          <input
            name="place"
            placeholder="Place"
            onChange={handleChange}
            required
            className="input"
          />

          <input
            name="age"
            type="number"
            placeholder="Age"
            onChange={handleChange}
            required
            className="input"
          />

          <input
            name="email"
            type="email"
            placeholder="Email address"
            onChange={handleChange}
            required
            className="col-span-2 input"
          />

          <input
            name="phone"
            placeholder="Phone number"
            onChange={handleChange}
            required
            className="input"
          />

          <input
            name="education"
            placeholder="Education"
            onChange={handleChange}
            required
            className="input"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
            className="col-span-2 input"
          />

          <button
            type="submit"
            disabled={loading}
            className="col-span-2 mt-2 rounded-full bg-[#3a2f2a]
                       px-6 py-3 text-sm font-medium text-[#f6efe7]
                       hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Creating account…" : "Register"}
          </button>
        </form>

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-[#7a6a5f]">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="cursor-pointer font-medium text-[#3a2f2a] hover:underline"
          >
            Login
          </span>
        </p>
      </div>

      {/* Reusable input style */}
      <style>
        {`
          .input {
            width: 100%;
            border-radius: 0.75rem;
            border: 1px solid #d8c7b5;
            background-color: #fefcf9;
            padding: 0.75rem 1rem;
            font-size: 0.875rem;
            color: #3a2f2a;
            outline: none;
          }
          .input:focus {
            box-shadow: 0 0 0 1px #3a2f2a;
          }
        `}
      </style>
    </div>
  );
}

export default Register;
