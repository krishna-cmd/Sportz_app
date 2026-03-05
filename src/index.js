import express from "express";

const app = express();
const PORT = 8000;

app.use(express.json());

app.get("/", (req, res) => {
  return res.send("Hello World");
});

app.listen(process.env.PORT || 8000, () => {
  console.log(`The server is running on the port ${PORT}`);
});
