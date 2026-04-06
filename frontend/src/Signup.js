import React, { useState } from "react";
import axios from "axios";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      await axios.post("http://localhost:8000/signup", {
        name,
        email,
        password,
      });
      alert("Signup Successful 🔥");
    } catch {
      alert("Signup Failed ❌");
    }
  };

  return (
    <div className="card shadow p-4">
      <h3 className="text-center mb-3">📝 Signup</h3>

      <input
        className="form-control mb-2"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        className="form-control mb-3"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="btn btn-success w-100" onClick={handleSignup}>
        Signup 🚀
      </button>
    </div>
  );
}

export default Signup;