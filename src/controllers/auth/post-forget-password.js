// this code copyright @OmarRady -- 36

const User = require('../../models/User');
const bcrypt = require('bcrypt');

async function forgotPassword(req, res) {
  try {
    const { email } = req.body;

    // Validate email
    if (!email) {
      return res.status(400).json({ error: 'Email required' });
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: 'User not found' });
    }

    // Generate raw token (unique string) this line from chatgpt
    const rawToken = Date.now().toString() + user._id.toString();

    // Hash token directly with bcrypt
    const resetToken = await bcrypt.hash(rawToken, 10);

    // Set token expiry (1 hour)
    const expiryToken = new Date();
    expiryToken.setHours(expiryToken.getHours() + 1);

    // Save to user
    user.resetToken = resetToken;
    user.expiryToken = expiryToken;
    await user.save();

    console.log('Password reset link generated successfully.');

    res.status(200).json({
      message: 'Password reset token sent successfully',
      user: {
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

module.exports = forgotPassword;
