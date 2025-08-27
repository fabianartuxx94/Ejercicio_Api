
/* src/routes/auth.routes.js */
const { Router } = require('express');
const { check } = require('express-validator');
const validateFields = require('../middleware/validateFields');
const { register, login } = require('../controllers/auth.controller');

const router = Router();

router.post('/register', [
  check('name', 'El nombre es obligatorio').notEmpty(),
  check('email', 'Email no válido').isEmail(),
  check('password', 'La contraseña debe tener al menos 6 caracteres').isLength({ min: 6 }),
  validateFields
], register);

router.post('/login', [
  check('email', 'Email no válido').isEmail(),
  check('password', 'La contraseña es obligatoria').notEmpty(),
  validateFields
], login);

module.exports = router;
