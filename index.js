const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const userRouter = require("./routes/user");

const app = express();

app.use(express.json()); // sans ça pas de body reçu

// connexion à la bdd mongoose ici !
mongoose.connect(process.env.MONGO_URI);

app.get("/", (req, res) => {
  res.json({ message: "server on" });
});

// utiliser mes routes ici 👈
app.use(userRouter);

app.listen(3000, () => {
  console.log("Server started ✅");
});

// npx nodemon
// node index.js répété dès que vous sauvegardez un fichier
