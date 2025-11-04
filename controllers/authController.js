const User = require('../models/user');
const jwt = require('jsonwebtoken');
const { isEmail } = require('validator');

function genToken(user) {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!isEmail(email)) return res.status(400).json({ msg: 'Invalid email' });

    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'User already exists' });

    user = new User({ name, email, password });
    await user.save();

    res.json({ token: genToken(user) });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) return res.status(400).json({ msg: 'Invalid credentials' });

    res.json({ token: genToken(user) });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.me = async (req, res) => {
  res.json({ user: req.user });
};
