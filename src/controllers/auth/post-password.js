// this code copyright @OmarRady -- 36

const User = require('../../models/User');

async function resetPassword(req, res) {
  try {
    const { resetToken } = req.query;
    const { newPassword, confirmPassword } = req.body;

    // Validate newPassword
    if (!newPassword) {
      return res.status(400).json({ error: 'New password required' });
    }

    // Validate resetToken
    if (!resetToken) {
      return res.status(400).json({ error: 'Reset token required' });
    }

    // Validate passwords
    if (newPassword !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match' });
    }

    // Find user 
    const user = await User.findOne({ 
      resetToken,
      expiryToken: { $gt: new Date() }
    });

    if (!user) {
      return res.status(400).json({ error: 'Invalid or expired reset token' });
    }

    // Update password
    user.password = newPassword; 
    user.resetToken = null;
    user.expiryToken = null;
    
    await user.save();

    // Return success response
    res.status(200).json({
      ok: true,
      updatedUser: {
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

module.exports = resetPassword;
