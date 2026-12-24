// only lets the admin through
function requireAdmin(req, res, next) {
  if (req.session.isAdmin) {
    return next(); // logged in, carry on to the route
  }
  req.flash("error", "Please log in first");
  res.redirect("/admin/login");
}

module.exports = requireAdmin;
