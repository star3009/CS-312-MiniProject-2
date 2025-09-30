const express = require("express");
const axios = require("axios");
const app = express();
const PORT = 3000;

// 1. Setup view engine and static files
app.set("view engine", "ejs");
app.use(express.static("public"));

// 2. Body parser
app.use(express.urlencoded({ extended: true }));

// 3. GET home route (render form)
app.get("/", (req, res) => {
  res.render("index");
});

// 4. POST /search
app.post("/search", async (req, res) => {
  const cocktailName = req.body.cocktail;
  console.log("Searching for:", cocktailName);
  try {
    const response = await axios.get(
      `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${cocktailName}`
    );
    const drinks = response.data.drinks;
    res.render("results", { drinks, search: cocktailName });
  } catch (error) {
    console.error("Error fetching from API:", error.message);
    res.render("results", { drinks: null, search: cocktailName, error: "Error fetching cocktails" });
  }
});

// 5. Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
