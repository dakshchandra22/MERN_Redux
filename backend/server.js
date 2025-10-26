const express = require("express");
const notes = require("./data/node");
const dotenv = require("dotenv");

dotenv.config();

const app = express();


app.get("/", (req, res) => {
  res.send("API is running successfully ✅");
});

app.get("/api/notes", (req, res) => {
  res.json(notes);
});

app.get("/api/notes/:id", (req, res) => {
  const note = notes.find((n) => n._id === req.params.id);
  // console.log(req.params)
  res.send(note);
});

const PORT = process.env.PORT ;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
