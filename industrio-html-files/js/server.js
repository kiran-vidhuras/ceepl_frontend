const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve your static frontend files
app.use(express.static(path.join(__dirname, "industrio-html-files")));

// Default route → index.html
app.get("/*", (req, res) => {
  res.sendFile(path.join(__dirname, "industrio-html-files", "index.html"));
});


app.listen(PORT, () => {
  console.log(`Frontend running at http://localhost:${PORT}`);
});

