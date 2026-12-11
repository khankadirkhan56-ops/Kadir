const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000; // Railway khud PORT deta hai

app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Game chal raha hai port ${PORT} pe`);
});
