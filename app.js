const express = require("express");
const app = express();
const userRouter = require("./routes/user");

const port = 5000;
app.use(express.json());

const isvalid = (req, res, next) => {
  const { token } = req.query;
  if (token !== 123) {
    res.json({ error: "your are not access this value" });
    return;
  }
  console.log(token);
  next();
};

app.use("/api/user", isvalid, userRouter);

app.get("/", (req, res) => {
  res.send("server is running successful");
});

app.listen(port, () => {
  console.log(`server running or ${port}`);
});
