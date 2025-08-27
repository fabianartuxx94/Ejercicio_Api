
/* src/controllers/auth.controller.js */
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '2h' });
};

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ ok: false, msg: 'El email ya está registrado' });

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const user = await User.create({ name, email, password: hash });

    const token = signToken({ uid: user.id, name: user.name, email: user.email });

    res.status(201).json({ ok: true, user, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, msg: 'Error del servidor' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ ok: false, msg: 'Credenciales inválidas' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ ok: false, msg: 'Credenciales inválidas' });

    const token = signToken({ uid: user.id, name: user.name, email: user.email });

    res.json({ ok: true, user: user.toJSON(), token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, msg: 'Error del servidor' });
  }
};
