import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/api";

function BookCard({ book }) {
  const [likes, setLikes] = useState(book.likes || 0);
  const [comments, setComments] = useState(book.comments || []);
  const [commentText, setCommentText] = useState("");

  const token = localStorage.getItem("token");

  // ✅ Fetch updated likes & comments
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await API.get(`/books/${book._id}`);
        setLikes(res.data.likes || 0);
        setComments(res.data.comments || []);
      } catch (err) {
        console.error("Failed to fetch book details:", err);
      }
    };
    fetchBook();
  }, [book._id]);

  // ❤️ Like book
  const handleLike = async () => {
    if (!token) return alert("Please login first");

    try {
      const res = await API.post(
        `/books/${book._id}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setLikes(res.data.likes);
    } catch (err) {
      alert(err.response?.data?.message || "Like failed");
    }
  };

  // 💬 Comment
  const handleComment = async () => {
    if (!token) return alert("Please login first");
    if (!commentText.trim()) return;

    try {
      const res = await API.post(
        `/books/${book._id}/comment`,
        { text: commentText },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setComments(res.data);
      setCommentText("");
    } catch (err) {
      alert("Comment failed");
    }
  };

  return (
    <div style={styles.card}>
      <img
        src={book.image || "https://via.placeholder.com/200x260"}
        alt={book.title}
        style={styles.image}
      />

      <h3>{book.title}</h3>
      <p><b>Author:</b> {book.author}</p>

      <p style={{ color: book.available ? "green" : "red" }}>
        {book.available ? "Available" : "Rented"}
      </p>

      <button onClick={handleLike}>❤️ {likes}</button>

      <div style={{ marginTop: "8px" }}>
        <input
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Add comment..."
          style={styles.input}
        />
        <button onClick={handleComment}>💬</button>
      </div>

      <div style={{ marginTop: "6px", textAlign: "left" }}>
        {comments.map((c) => (
          <p key={c._id}>
            <b>{c.user?.name || "User"}:</b> {c.text}
          </p>
        ))}
      </div>

      <Link to={`/books/${book._id}`}>View Book</Link>
    </div>
  );
}

const styles = {
  card: {
    width: "230px",
    padding: "10px",
    margin: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "260px",
    objectFit: "cover",
  },
  input: {
    width: "70%",
    marginRight: "4px",
  },
};

export default BookCard;
