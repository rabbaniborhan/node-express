const express = require("express");
const app = express();
const userRouter = require("./routes/user");

const port = 5000;
app.use(express.json());

app.use("/api/user", userRouter);

app.get("/", (req, res) => {
  res.send("server is running successful");
});

app.listen(port, () => {
  console.log(`server running or ${port}`);
});
