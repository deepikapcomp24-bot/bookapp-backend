import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function AddBook() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    genre: "",
    description: "",
    publicationYear: "",
    isbn: "",
    price: "",
    image: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login again");
      return;
    }

    try {
      const res = await API.post(
        "/books/add-book",
        {
          ...form,
          price: Number(form.price),
          publicationYear: Number(form.publicationYear),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          withCredentials: true, // 🔥 IMPORTANT FOR CORS
        }
      );

      console.log("BOOK ADDED:", res.data);
      alert("✅ Book added successfully");
      navigate("/admin");
    } catch (error) {
      console.error("❌ Add Book Error:", error);

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Server not reachable (CORS / backend down)");
      }
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Add New Book 📚</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "400px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <input name="title" placeholder="Title" onChange={handleChange} required />
        <input name="author" placeholder="Author" onChange={handleChange} required />
        <input name="genre" placeholder="Genre" onChange={handleChange} />
        <input
          name="publicationYear"
          placeholder="Year"
          type="number"
          onChange={handleChange}
        />
        <input name="isbn" placeholder="ISBN (unique)" onChange={handleChange} />
        <input
          name="price"
          placeholder="Price"
          type="number"
          onChange={handleChange}
        />
        <input name="image" placeholder="Image URL" onChange={handleChange} />
        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />

        <button type="submit" style={{ padding: "8px 15px", cursor: "pointer" }}>
          Add Book
        </button>
      </form>
    </div>
  );
}

export default AddBook;