import { useEffect, useState } from "react";
import API from "../api/api";
import BookCard from "../components/BookCard";
import { motion } from "framer-motion";

function Home() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    API.get("/books").then(res => setBooks(res.data || []));
  }, []);

  const filteredBooks = books.filter(
    b =>
      b.title?.toLowerCase().includes(search.toLowerCase()) ||
      b.author?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-[#f6efe7] min-h-screen">
      {/* 🌿 HERO */}
      <section className="mx-auto max-w-7xl grid grid-cols-2 items-center gap-16 px-16 py-28">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <p className="text-xs tracking-[0.3em] text-[#6b5b50] mb-4">
            THE MODERN LIBRARY
          </p>

          <h1 className="text-6xl font-serif text-[#3a2f2a] leading-tight">
            Curated <br /> Book Collection
          </h1>

          <p className="mt-8 text-sm text-[#6b5b50] max-w-md leading-relaxed">
            Discover thoughtfully selected books that inspire imagination,
            reflection, and calm reading moments.
          </p>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
            alt="Library"
            className="w-[480px] rounded-3xl shadow-2xl"
          />
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-black/10 to-transparent" />
        </motion.div>
      </section>

      {/* 🔍 SEARCH (kept only here, not navbar) */}
      <div className="px-20 mb-16">
        <input
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-[380px] rounded-full border border-[#cbb8a5]
                     bg-[#fdfaf7] px-6 py-3 text-sm
                     focus:outline-none focus:ring-1 focus:ring-[#b8a89a]"
        />
      </div>

      {/* 📚 BOOK GRID */}
      <motion.section
        className="px-20 pb-24 flex flex-wrap justify-center gap-14"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.12 } }
        }}
      >
        {filteredBooks.map(book => (
          <BookCard key={book._id} book={book} />
        ))}
      </motion.section>
    </div>
  );
}

export default Home;
