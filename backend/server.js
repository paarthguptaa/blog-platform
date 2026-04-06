const express = require("express");
require("dotenv").config();
const cors = require("cors");

const connectDB = require("./config/db");
const User = require("./models/User");
const Post = require("./models/Post");
const Comment = require("./models/Comment");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const app = express();

// 🔥 middleware
app.use(express.json());
app.use(cors()); // ✅ IMPORTANT (frontend connect ke liye)

// 🔌 connect DB
connectDB();

// 🔐 AUTH MIDDLEWARE
const auth = (req, res, next) => {
  const token = req.header("Authorization");

  if (!token) {
    return res.status(401).send("No token, access denied");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id;
    next();
  } catch (error) {
    return res.status(400).send("Invalid token");
  }
};

// ✅ TEST
app.get("/", (req, res) => {
  res.send("API Running...");
});

// ✅ SIGNUP
app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).send("All fields required");
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).send("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
    });

    await user.save();

    res.send("User Registered Successfully");
  } catch (error) {
    console.log("SIGNUP ERROR:", error);
    res.status(500).send("Error");
  }
});

// ✅ LOGIN
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).send("User not found");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).send("Wrong password");

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ message: "Login Successful", token });
  } catch (error) {
    console.log("LOGIN ERROR:", error);
    res.status(500).send("Error");
  }
});

// ✅ CREATE POST
app.post("/create-post", auth, async (req, res) => {
  try {
    const { title, content } = req.body;

    const post = new Post({
      title,
      content,
      user: req.user,
    });

    await post.save();

    res.send("Post Created Successfully");
  } catch (error) {
    console.log("CREATE POST ERROR:", error);
    res.status(500).send("Error");
  }
});

// ✅ GET ALL POSTS
app.get("/posts", async (req, res) => {
  try {
    const posts = await Post.find().populate("user", "name email");
    res.json(posts);
  } catch (error) {
    res.status(500).send("Error");
  }
});

// ✅ MY POSTS
app.get("/my-posts", auth, async (req, res) => {
  try {
    const posts = await Post.find({ user: req.user });
    res.json(posts);
  } catch (error) {
    res.status(500).send("Error");
  }
});

// ✅ DELETE POST
app.delete("/delete-post/:id", auth, async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.send("Post Deleted");
  } catch (error) {
    res.status(500).send("Error");
  }
});

// ✅ UPDATE POST
app.put("/update-post/:id", auth, async (req, res) => {
  try {
    const { title, content } = req.body;

    await Post.findByIdAndUpdate(req.params.id, {
      title,
      content,
    });

    res.send("Post Updated");
  } catch (error) {
    res.status(500).send("Error");
  }
});

// ❤️ LIKE / UNLIKE
app.put("/like-post/:id", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).send("Post not found");

    if (!post.likes) post.likes = [];

    const index = post.likes.findIndex(
      (id) => id.toString() === req.user
    );

    if (index !== -1) {
      post.likes.splice(index, 1);
      await post.save();
      return res.send("Post Unliked");
    } else {
      post.likes.push(req.user);
      await post.save();
      return res.send("Post Liked");
    }
  } catch (error) {
    console.log("LIKE ERROR:", error);
    res.status(500).send("Error");
  }
});

// 💬 ADD COMMENT
app.post("/add-comment/:postId", auth, async (req, res) => {
  try {
    const { text } = req.body;

    const comment = new Comment({
      text,
      user: req.user,
      post: req.params.postId,
    });

    await comment.save();

    res.send("Comment Added");
  } catch (error) {
    res.status(500).send("Error");
  }
});

// 💬 GET COMMENTS
app.get("/comments/:postId", async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate("user", "name");

    res.json(comments);
  } catch (error) {
    res.status(500).send("Error");
  }
});

// 🚀 START SERVER
app.listen(8000, () => {
  console.log("Server running on port 8000");
});