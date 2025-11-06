require("dotenv").config();
import express from "express";
const app = express();

const PORT = process.env.PORT;

app.get("/", () => {
  console.log("Server is running");
});

app.listen(PORT, () => console.log(`Server is running at PORT ${PORT}`));
