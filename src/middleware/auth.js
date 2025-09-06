const Session = require('../models/Session');

const authenticateToken = async (req, res, next) => {
  const token = req.headers.token;
  
  if (!token) {
    return res.status(200).json({ message: 'Not authenticated' });
  }

  try {
    // Find session by token
    const session = await Session.findOne({ token });
    
    if (!session) {
      return res.status(200).json({ message: 'Not authenticated' });
    }
    
    // Add user info to request
    req.user = {
      username: session.username,
      role: session.role
    };
    
    next();
  } catch (error) {
    console.error('Authentication error:', error);
    return res.status(500).json({ error: 'Authentication failed' });
  }
};

module.exports = { authenticateToken };