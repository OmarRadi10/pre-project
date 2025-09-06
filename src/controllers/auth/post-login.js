// this code copyright @OmarRady -- 36

const User = require('../../models/User');
const bcrypt = require('bcrypt');

async function loginStart(req, res) {
  try {
    const { username, password } = req.body;

    // Validate required fields
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    // Find user
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ error: 'Username not found' });
    }

    // Check password (using comparePassword method from User model)
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(400).json({ error: 'Wrong password' });
    }

    // Check if user already has an active OTP
    if (user.otp && user.otpExpiry && user.otpExpiry > new Date()) {
      return res.status(400).json({ error: 'User already has an active OTP' });
    }

    // Generate OTP (6-digit number) || notes: bcrypt library works with Strings because use toString this notes form omar to you ...... gave me bonus please
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const hashedOtp = await bcrypt.hash(otp, 10);

    // OTP expiry 5 minutes
    const otpExpiry = new Date();
    otpExpiry.setMinutes(otpExpiry.getMinutes() + 5);

  
    user.otp = hashedOtp;
    user.otpExpiry = otpExpiry;
    await user.save();              // Save hashed OTP to user

    console.log('OTP:', otp);


    res.status(200).json({
      message: 'OTP sent successfully',
      user: {
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login start error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

module.exports = loginStart;
