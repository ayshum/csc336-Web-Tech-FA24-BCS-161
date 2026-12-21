// Runs on every request and prints the method and the url
function logger(req, res, next) {
  console.log(req.method + " " + req.url);
  next();
}

module.exports = logger;