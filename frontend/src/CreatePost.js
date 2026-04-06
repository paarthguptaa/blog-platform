import React, { useState } from "react";
import axios from "axios";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const createPost = async () => {
    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:8000/create-post",
        { title, content },
        { headers: { Authorization: token } }
      );

      alert("Post Created 🚀");
      setTitle("");
      setContent("");
    } catch {
      alert("Error ❌");
    }
  };

  return (
    <div className="card shadow p-4">
      <h3 className="mb-3">✍️ Create Post</h3>

      <input
        className="form-control mb-2"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="form-control mb-3"
        placeholder="Write something..."
        rows="3"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

     <textarea
  className="form-control mb-3"
  rows="3"
  placeholder="Write something..."
/>

      <button className="btn btn-dark w-100" onClick={createPost}>
        Post 🚀
      </button>
    </div>
  );
}

export default CreatePost;