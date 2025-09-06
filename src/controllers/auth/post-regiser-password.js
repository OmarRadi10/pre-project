const User = require("../../models/User");

async function registerUser(req, res) {
  try {
    const { username, password, email, firstName, lastName } = req.body;

    // Validate required fields
    if (!username || !password || !email) {
      return res.status(400).json({ error: 'Username, password, and email are required' });
    }

    // Check if username already exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    // Create new user
    const newUser = new User({
      username,
      password,
      email,
      firstName,
      lastName
    });

    await newUser.save();

    res.status(201).json({ ok: true });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
}

module.exports = registerUser;
