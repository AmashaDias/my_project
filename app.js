const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// Home route - show form
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// POST route - take name and redirect using GET
app.post("/submit", (req, res) => {
  const username = req.body.username;
  res.redirect(`/greet?name=${encodeURIComponent(username)}`);
});

// GET route - display the name
app.get("/greet", (req, res) => {
  const name = req.query.name || "Guest";
  res.send(`
    <html>
      <head>
        <title>Greeting</title>
      </head>
      <body>
        <h1>Hello, ${name}!</h1>
        <a href="/">Go Back</a>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});