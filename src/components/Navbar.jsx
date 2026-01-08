import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <motion.header
      initial={{ y: -25, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative bg-[#f6efe7] px-16 py-10"
    >
      {/* 🍂 Decorative Leaves */}
      <img
        src="/leaf-left.svg"
        alt=""
        className="pointer-events-none absolute left-6 top-6 w-24 opacity-[0.08]"
      />
      <img
        src="/leaf-right.svg"
        alt=""
        className="pointer-events-none absolute right-6 top-8 w-28 opacity-[0.08]"
      />

      {/* Center Content */}
      <div className="relative flex items-center justify-center">
        {/* Title */}
        <h1 className="text-4xl tracking-[0.5em] text-[#3a2f2a] font-light">
          LIBRARY
        </h1>

        {/* Right Menu */}
        <div className="absolute right-0 flex gap-6 text-xs tracking-widest text-[#5a4a42]">
          {token && (
            <span
              onClick={() => navigate("/profile")}
              className="cursor-pointer hover:text-[#3a2f2a]"
            >
              ACCOUNT
            </span>
          )}
          {token ? (
            <span
              onClick={handleLogout}
              className="cursor-pointer hover:text-[#3a2f2a]"
            >
              LOGOUT
            </span>
          ) : (
            <Link to="/login" className="hover:text-[#3a2f2a]">
              LOGIN
            </Link>
          )}
        </div>
      </div>

      {/* 📜 Vintage Divider */}
      <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-[#cbb8a5] to-transparent opacity-70" />
    </motion.header>
  );
}

export default Navbar;
