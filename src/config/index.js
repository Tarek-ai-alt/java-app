const port = Number.parseInt(process.env.PORT || "3000", 10);

module.exports = {
  appName: process.env.APP_NAME || "java-app",
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number.isNaN(port) ? 3000 : port
};
