import { useState } from "react";
import Signup from "./Signup";
import Login from "./Login";
import CreatePost from "./CreatePost";
import Posts from "./Posts";
import Profile from "./Profile";

function App() {
  const [dark, setDark] = useState(false);

  const token = localStorage.getItem("token"); // 🔥 important

  return (
    <div
      style={{
        backgroundColor: dark ? "#121212" : "#f8f9fa",
        color: dark ? "white" : "black",
        minHeight: "100vh",
      }}
    >
      {/* 🔥 Navbar */}
      <nav className="navbar navbar-dark bg-dark px-3 d-flex justify-content-between">
        <span className="navbar-brand mb-0 h1">🔥 Blog App</span>

        <div>
          <button
            className="btn btn-light me-2"
            onClick={() => setDark(!dark)}
          >
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>

          {token && (
            <button
              className="btn btn-danger"
              onClick={() => {
                localStorage.removeItem("token");
                alert("Logged out ❌");
                window.location.reload();
              }}
            >
              Logout 🚪
            </button>
          )}
        </div>
      </nav>

      <div className="container mt-4">
        {/* 🔐 Show signup/login only if NOT logged in */}
        {!token && (
          <div className="row g-3">
            <div className="col-md-6 col-12">
              <Signup />
            </div>

            <div className="col-md-6 col-12">
              <Login />
            </div>
          </div>
        )}

        {token && (
          <>
            <CreatePost />
            <hr />
            <Profile />
          </>
        )}

        <hr />

        <Posts />
      </div>
    </div>
  );
}

export default App;