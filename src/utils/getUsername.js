function getUsername(req) {

  if (req.user && req.user.username) {
    return req.user.username;
  }
  return null;
}

module.exports = getUsername;