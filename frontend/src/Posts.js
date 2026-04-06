import React, { useEffect, useState } from "react";
import axios from "axios";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState({});
  const [text, setText] = useState("");

  const fetchPosts = async () => {
    const res = await axios.get("http://localhost:8000/posts");
    setPosts(res.data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const likePost = async (id) => {
    const token = localStorage.getItem("token");

    await axios.put(
      `http://localhost:8000/like-post/${id}`,
      {},
      { headers: { Authorization: token } }
    );

    fetchPosts();
  };

  const fetchComments = async (postId) => {
    const res = await axios.get(`http://localhost:8000/comments/${postId}`);
    setComments({ ...comments, [postId]: res.data });
  };

  const addComment = async (postId) => {
    const token = localStorage.getItem("token");

    await axios.post(
      `http://localhost:8000/add-comment/${postId}`,
      { text },
      { headers: { Authorization: token } }
    );

    setText("");
    fetchComments(postId);
  };

  return (
    <div>
      <h2 className="mb-3">📰 Feed</h2>

      {posts.map((post) => (
        <div key={post._id} className="card shadow mb-4">
          <div className="card-body">
            <h5 className="card-title">{post.title}</h5>
            <p className="card-text">{post.content}</p>
            <p className="text-muted">By {post.user?.name}</p>

            <button
              className="btn btn-outline-danger btn-sm me-2"
              onClick={() => likePost(post._id)}
            >
              ❤️ {post.likes?.length || 0}
            </button>

            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={() => fetchComments(post._id)}
            >
              💬 Comments
            </button>

            <div className="mt-3">
              {comments[post._id]?.map((c) => (
                <div key={c._id} className="border p-2 mb-1 rounded">
                  <b>{c.user?.name}:</b> {c.text}
                </div>
              ))}
            </div>

            <div className="d-flex mt-2">
              <input
                className="form-control me-2"
                placeholder="Write comment..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <button
                className="btn btn-primary"
                onClick={() => addComment(post._id)}
              >
                Post
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Posts;