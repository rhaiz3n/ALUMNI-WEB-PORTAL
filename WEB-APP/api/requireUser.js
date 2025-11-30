function requireUser(req, res, next) {
  const user = req.session.user;

  if (!user || user.role !== "user") {
    req.session.destroy(() => {
      res.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
      res.set("Pragma", "no-cache");
      res.set("Expires", "0");

      return res.send(`
        <script>
          window.location.replace("/");
        </script>
      `);
    });
    return;
  }

  // Prevent caching
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
  res.set("Pragma", "no-cache");
  res.set("Expires", "0");

  next();
}

module.exports = requireUser;
