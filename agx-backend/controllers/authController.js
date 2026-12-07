const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const googleLogin = async (req, res) => {
  const { idToken } = req.body;

  try {
    if (idToken === 'mock_id_token') {
      return res.status(200).json({
        success: true,
        token: 'mock_jwt_token_12345',
        user: {
          id: 'mock_user_123',
          name: 'Karthick (Mock)',
          email: 'test@example.com',
          avatar: 'https://i.pravatar.cc/150',
          role: 'user',
          isPremium: false,
        },
      });
    }

    const ticket = await client.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const { sub: googleId, email, name, picture: avatar } = ticket.getPayload();

    let user = await User.findOne({ googleId });

    if (!user) {
      user = await User.create({
        googleId,
        email,
        name,
        avatar,
      });
    } else {
      user.lastLogin = Date.now();
      await user.save();
    }

    const token = jwt.sign(
      { id: user._id, role: user.role, isPremium: user.isPremium },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        role: user.role,
        isPremium: user.isPremium,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(401).json({ success: false, message: 'Invalid Google Token' });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

module.exports = { googleLogin, getMe };
