// src/controllers/user.controller.js
// User endpoints: profile, list users (admin only), etc.

const User = require("../models/User");

async function me(req, res, next) {
  try {
    // req.user is attached by auth middleware
    res.json({ success: true, user: req.user });
  } catch (err) {
    next(err);
  }
}

async function listUsers(req, res, next) {
  try {
    const users = await User.find().select("name email role createdAt");
    res.json({ success: true, users });
  } catch (err) {
    next(err);
  }
}

module.exports = { me, listUsers };
