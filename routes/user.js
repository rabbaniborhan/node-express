const express = require("express");
const router = express.Router();

const {
  getUsers,
  updateUsers,
  deleteUsers,
} = require("../controllers/userControllers");

router.get("/getUser", getUsers);
router.get("/updateUser", updateUsers);
router.get("/deleteUser", deleteUsers);

module.exports = router;
