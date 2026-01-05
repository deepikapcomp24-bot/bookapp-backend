import { useEffect, useState } from "react";
import API from "../api/api";
import BookCard from "../components/BookCard";

function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await API.get("/books");
      console.log("Books from API:", res.data);

      if (Array.isArray(res.data)) {
        setBooks(res.data);
      } else {
        console.warn("Books data is not an array:", res.data);
        setBooks([]);
      }
    } catch (err) {
      console.error("Failed to fetch books:", err);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📚 Featured Books</h2>

      {loading && <p>Loading books...</p>}

      {!loading && books.length === 0 && <p>No books found</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
        {books.map((book) => (
          <BookCard key={book._id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default Home;
