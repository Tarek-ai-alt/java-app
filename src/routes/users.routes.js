const router = require("express").Router();
const usersController = require("../controllers/users.controller");

router.get("/", usersController.listUsers);
router.get("/:id", usersController.getUser);
router.post("/", usersController.createUser);

module.exports = router;
