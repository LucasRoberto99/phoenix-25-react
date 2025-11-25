const mongoose = require("mongoose");

// ⚠️ dans l'interface visuelle mongoDBCompass la collection aura ce nom : "users"
const User = mongoose.model("User", {
  username: String,
  email: String,
  token: String,
  //   description: String,
  hash: String,
  salt: String,
});

module.exports = User;
