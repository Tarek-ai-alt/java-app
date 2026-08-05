const router = require("express").Router();

router.use("/health", require("./health.routes"));
router.use("/users", require("./users.routes"));

router.get("/", (_req, res) => {
  res.json({
    application: "java-app",
    framework: "Express.js",
    message: "Production-style Express.js application is running"
  });
});

module.exports = router;
