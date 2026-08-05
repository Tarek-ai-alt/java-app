const userService = require("../services/user.service");

function listUsers(_req, res) {
  res.json({ data: userService.listUsers() });
}

function getUser(req, res, next) {
  try {
    const user = userService.getUser(req.params.id);
    res.json({ data: user });
  } catch (error) {
    next(error);
  }
}

function createUser(req, res, next) {
  try {
    const user = userService.createUser(req.body);
    res.status(201).json({ data: user });
  } catch (error) {
    next(error);
  }
}

module.exports = { listUsers, getUser, createUser };
