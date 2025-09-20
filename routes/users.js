import express from "express";
import User from "./models/User.js";
import auth from "./middleware/auth.js";

const router = express.Router();

// Get all users (protected)
router.get("/", auth, async (req, res) => {
  const users = await User.find().select("-password"); // hide password
  res.json(users);
});

// Get one user
router.get("/:id", auth, async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

// Update user
router.put("/:id", auth, async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(user);
});

// Delete user
router.delete("/:id", auth, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

export default router;
