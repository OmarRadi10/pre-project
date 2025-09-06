const Session = require('../../models/Session');

async function logout(req, res) {
  try {
    const token = req.headers.token;
    
    if (!token) {
      return res.status(200).json({ message: 'Not authenticated' });
    }

    // Delete session
    const result = await Session.deleteOne({ token });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "Can't logout" });
    }

    res.status(200).json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

module.exports = logout;