const express = require("express");
const User = require("../models/User");
const uid2 = require("uid2");
const SHA256 = require("crypto-js/sha256");
const encBase64 = require("crypto-js/enc-base64");

const router = express.Router();

router.post("/auth/signup", async (req, res) => {
  try {
    const { username, password, email } = req.body;

    const newUser = new User({
      username: username,
      email: email,
    });

    // générer un token
    const token = uid2(16);
    const salt = uid2(16);
    const hash = SHA256(password + salt).toString(encBase64);

    newUser.token = token;
    newUser.salt = salt;
    newUser.hash = hash;

    await newUser.save();

    const responseObj = {
      _id: newUser._id,
      username: newUser.username,
      email: newUser.email,
      token: newUser.token,
    };

    res.status(201).json({ message: "user created", data: responseObj });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message, state: "error" });
  }
});

router.post("/auth/login", async (req, res) => {
  try {
    const { password, email } = req.body;

    const userEmail = await User.findOne({ email: email }); // c'est soit un compte soit null

    const testHash = SHA256(password + userEmail.salt).toString(encBase64);

    // on répond au client les informations de connexion si les hash sont identiques
    if (testHash !== userEmail.hash) {
      return res
        .status(401)
        .json({ message: "incorect password", state: "error" });
    }

    const responseObj = {
      _id: userEmail._id,
      username: userEmail.username,
      email: userEmail.email,
      token: userEmail.token,
    };

    res.json({ message: "logged", data: responseObj });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message, state: "error" });
  }
});

module.exports = router;
