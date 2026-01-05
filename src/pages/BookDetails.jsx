import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";

function BookDetails() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBook();
  }, []);

  const fetchBook = async () => {
    try {
      const res = await API.get(`/books/${id}`);
      setBook(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  /* ❤️ LIKE BOOK */
  const handleLike = async () => {
    try {
      const res = await API.post(`/books/like/${id}`);
      setBook({ ...book, likes: res.data.likes });
    } catch (err) {
      alert("Please login to like this book");
    }
  };

  /* 💬 ADD COMMENT */
  const handleAddComment = async () => {
    if (!commentText.trim()) return;

    try {
      setLoading(true);
      await API.post(`/books/comment/${id}`, { text: commentText });
      setCommentText("");
      fetchBook(); // refresh comments
    } catch (err) {
      alert("Please login to comment");
    } finally {
      setLoading(false);
    }
  };

  if (!book) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "800px" }}>
      {/* 📘 Book Info */}
      <img
        src={book.image}
        alt={book.title}
        style={{ width: "300px", height: "400px", objectFit: "cover" }}
      />

      <h2>{book.title}</h2>
      <h4>Author: {book.author}</h4>
      <p><strong>ISBN:</strong> {book.isbn}</p>
      <p>{book.description}</p>

      {/* ❤️ Likes */}
      <button onClick={handleLike}>
        ❤️ Like ({book.likes || 0})
      </button>

      <hr />

      {/* 💬 Comments */}
      <h3>Comments</h3>

      {book.comments && book.comments.length === 0 && (
        <p>No comments yet</p>
      )}

      {book.comments &&
        book.comments.map((c, index) => (
          <div key={index} style={{ marginBottom: "10px" }}>
            <strong>{c.user?.name || "User"}:</strong>
            <p>{c.text}</p>
          </div>
        ))}

      {/* ➕ Add Comment */}
      <textarea
        value={commentText}
        onChange={(e) => setCommentText(e.target.value)}
        placeholder="Write a comment..."
        rows="3"
        style={{ width: "100%", marginTop: "10px" }}
      />

      <button
        onClick={handleAddComment}
        disabled={loading}
        style={{ marginTop: "10px" }}
      >
        {loading ? "Posting..." : "Post Comment"}
      </button>
    </div>
  );
}

export default BookDetails;
