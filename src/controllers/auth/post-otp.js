// this code copyright @OmarRady -- 36

const User = require('../../models/User');
const Session = require('../../models/Session');
const bcrypt = require('bcrypt');

async function verifyOtp(req, res) {
  try {
    const { username, otpCode } = req.body;

    // Validate required fields
    if (!username || !otpCode) {
      return res.status(400).json({ error: 'Username and OTP code are required' });
    }

    // Find user
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ error: 'User not found' });
    }

    // Check if OTP exists and is valid
    if (!user.otp || !user.otpExpiry) {
      return res.status(401).json({ error: 'No active OTP' });
    }

    // Check if OTP is expired
    if (user.otpExpiry < new Date()) {
      return res.status(401).json({ error: 'OTP expired' });
    }

    // Verify OTP using bcrypt
    const isOtpValid = await bcrypt.compare(otpCode.toString(), user.otp);
    if (!isOtpValid) {
      return res.status(401).json({ error: 'Invalid OTP' });
    }

    // Generate session token using bcrypt
    const token = await bcrypt.hash(Date.now().toString() + user._id.toString(), 10);

    // Create session
    const session = new Session({
      username: user.username,
      token,
      role: user.role
    });

    await session.save();

    // Clear OTP
    user.otp = null;
    user.otpExpiry = null;
    await user.save();

    // Return success response
    res.status(200).json({
      message: 'Login successful',
      user: {
        username: user.username,
        email: user.email,
        role: user.role
      },
      session: {
        username: session.username,
        token: session.token,
        role: session.role
      }
    });
  } catch (error) {
    console.error('OTP verification error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

module.exports = verifyOtp;
