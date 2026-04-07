const trackRoute = require("./routes/trackRoute");
const matchRoute = require("./routes/matchRoute");
const express = require("express");
const app = express();
require("dotenv").config();

app.use(express.json());
app.use("/api/track", trackRoute); 
app.use("/api/match", matchRoute);
app.get("/", (req, res) => {
  res.send("TrustTrack Backend Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});