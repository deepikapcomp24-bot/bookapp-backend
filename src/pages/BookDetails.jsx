import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";

function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(false);
  const [likeLoading, setLikeLoading] = useState(false);

  useEffect(() => {
    fetchBook();
  }, [id]);

  const fetchBook = async () => {
    try {
      const res = await API.get(`/books/${id}`);
      setBook(res.data);
    } catch (err) {
      console.error("Fetch Book Error:", err);
    }
  };

  /* ❤️ Like */
  const handleLike = async () => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Please login to like this book");

    try {
      setLikeLoading(true);
      const res = await API.post(
        `/books/${id}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // Backend should return updated likes count
      setBook((prev) => ({ ...prev, likes: res.data.likes }));
    } catch (err) {
      console.error("Like Error:", err);
      alert(err.response?.data?.message || "Like failed");
    } finally {
      setLikeLoading(false);
    }
  };

  /* 📦 Request Rental */
  const handleRequestRental = async () => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Please login to request rental");

    if (!book.available) return alert("This book is already rented");

    try {
      await API.post(
        "/rentals/request",
        { bookId: id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Rental request sent successfully 📚");
      fetchBook();
    } catch (err) {
      console.error("Rental Error:", err);
      alert(err.response?.data?.message || "Rental request failed");
    }
  };

  /* 💬 Comment */
  const handleAddComment = async () => {
    if (!commentText.trim()) return;

    const token = localStorage.getItem("token");
    if (!token) return alert("Please login to comment");

    try {
      setLoading(true);
      await API.post(
        `/books/${id}/comment`,
        { text: commentText },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCommentText("");
      fetchBook();
    } catch (err) {
      console.error("Comment Error:", err);
      alert("Comment failed");
    } finally {
      setLoading(false);
    }
  };

  if (!book) return <p className="p-10 text-[#6b5b50]">Loading...</p>;

  return (
    <div className="min-h-screen bg-[#fbf4ec] px-10 py-8">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 rounded-full bg-[#e8dccf] px-4 py-2 text-sm text-[#4b3b32]"
      >
        ← Back
      </button>

      {/* Main Card */}
      <div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow">
        <div className="flex gap-10">
          {/* Image */}
          <img
            src={book.image || "https://via.placeholder.com/300x400"}
            alt={book.title}
            className={"h-400px w-70px rounded-2xl object-cover"}
          />
    

          {/* Info */}
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-[#4b3b32]">{book.title}</h2>
            <p className="mt-1 text-[#7a6a5f]">by {book.author}</p>

            <div className="mt-4 space-y-2 text-sm text-[#6b5b50]">
              <p><strong>ISBN:</strong> {book.isbn}</p>
              <p><strong>Genre:</strong> {book.genre || "N/A"}</p>
              <p><strong>Year:</strong> {book.publicationYear || "N/A"}</p>
              <p>
                <strong>Status:</strong>{" "}
                <span className={book.available ? "text-green-600 font-medium" : "text-red-500 font-medium"}>
                  {book.available ? "Available" : "Rented"}
                </span>
              </p>
            </div>

            <p className="mt-6 text-sm text-[#6b5b50]">{book.description}</p>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                onClick={handleLike}
                disabled={likeLoading}
                className={`rounded-full bg-[#f3e9dd] px-4 py-2 text-sm text-[#4b3b32] hover:bg-[#e6d8c9] ${
                  likeLoading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                ❤️ Like ({book.likes || 0})
              </button>

              <button
                onClick={handleRequestRental}
                disabled={!book.available}
                className={`rounded-full px-5 py-2 text-sm text-white ${
                  book.available ? "bg-[#4b3b32] hover:opacity-90" : "bg-gray-400 cursor-not-allowed"
                }`}
              >
                {book.available ? "📦 Request Rental" : "🚫 Already Rented"}
              </button>

              <span className="text-sm text-[#7a6a5f]">
                💬 {book.comments?.length || 0} Comments
              </span>
            </div>
          </div>
        </div>

        {/* Comments Section */}
        <div className="mt-10">
          <h3 className="mb-4 text-lg font-semibold text-[#4b3b32]">Comments</h3>

          {book.comments?.length === 0 ? (
            <p className="text-sm text-[#7a6a5f]">No comments yet</p>
          ) : (
            <div className="space-y-4">
              {book.comments.map((c, i) => (
                <div key={i} className="rounded-xl bg-[#f7efe6] p-4">
                  <p className="text-sm font-medium text-[#4b3b32]">{c.user?.name || "User"}</p>
                  <p className="text-sm text-[#6b5b50]">{c.text}</p>
                </div>
              ))}
            </div>
          )}

          {/* Add Comment */}
          <textarea
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Write a comment..."
            rows="3"
            className="mt-6 w-full rounded-xl border border-[#d8c7b5] px-4 py-2 text-sm text-[#4b3b32] focus:outline-none"
          />
          <button
            onClick={handleAddComment}
            disabled={loading}
            className="mt-4 rounded-xl bg-[#4b3b32] px-6 py-2 text-sm text-white hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Posting..." : "Post Comment"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;
