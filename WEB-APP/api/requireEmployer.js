function requireEmployer(req, res, next) {
  const user = req.session.user;

  if (!user || user.role !== 'employer') {
    // Destroy session and redirect
    req.session.destroy(() => {
      res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
      res.set('Pragma', 'no-cache');
      res.set('Expires', '0');

      return res.send(`
        <script>
          window.location.replace("/");
        </script>
      `);
    });
    return;
  }

  // Prevent caching for logged-in employer
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');

  next();
}

module.exports = requireEmployer;

