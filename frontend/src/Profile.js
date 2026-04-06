import React, { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [posts, setPosts] = useState([]);

  const fetchMyPosts = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await axios.get("http://localhost:8000/my-posts", {
        headers: { Authorization: token },
      });

      setPosts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchMyPosts();
  }, []);

  return (
    <div className="mt-4">
      <h2>👤 My Posts</h2>

      {posts.map((post) => (
        <div key={post._id} className="card p-3 mb-2">
          <h5>{post.title}</h5>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
}

export default Profile;