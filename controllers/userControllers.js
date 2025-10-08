const user = [
  { id: 1, name: "borhan rabbani" },
  { id: 2, name: "Rumana akter bithi" },
  { id: 3, name: "Rumana siddika rumi" },
];

const getUsers = (req, res) => {
  res.status(200).json(user);
};
const deleteUsers = (req, res) => {
  res.status(200).json({ message: "delete user logic here", user });
};
const updateUsers = (req, res) => {
  res.status(200).json({ message: "update user logic here", user });
};

module.exports = {
  getUsers,
  deleteUsers,
  updateUsers,
};
