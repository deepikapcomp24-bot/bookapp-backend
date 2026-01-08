import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await API.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);

      navigate(res.data.user.role === "admin" ? "/admin" : "/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f6efe7] px-4">
      {/* Card */}
      <div className="relative w-full max-w-md rounded-3xl
                      bg-[#fdfaf7] px-10 py-12
                      shadow-[0_20px_40px_rgba(0,0,0,0.08)]">

        {/* Heading */}
        <h2 className="text-center text-3xl font-serif text-[#3a2f2a]">
          Welcome Back
        </h2>
        <p className="mt-2 text-center text-sm text-[#7a6a5f]">
          Sign in to your personal library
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
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-xl border border-[#d8c7b5]
                       bg-[#fefcf9] px-4 py-3 text-sm text-[#3a2f2a]
                       focus:outline-none focus:ring-1 focus:ring-[#3a2f2a]"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-xl border border-[#d8c7b5]
                       bg-[#fefcf9] px-4 py-3 text-sm text-[#3a2f2a]
                       focus:outline-none focus:ring-1 focus:ring-[#3a2f2a]"
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-2 rounded-full bg-[#3a2f2a]
                       px-6 py-3 text-sm font-medium text-[#f6efe7]
                       hover:opacity-90 transition
                       disabled:opacity-50"
          >
            {loading ? "Signing in…" : "Login"}
          </button>
        </form>

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-[#7a6a5f]">
          Don&apos;t have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="cursor-pointer font-medium text-[#3a2f2a] hover:underline"
          >
            Create one
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
