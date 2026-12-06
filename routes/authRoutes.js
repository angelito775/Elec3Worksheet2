const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

router.post('/demo-token', (req, res, next) => {
  try {
    const demoUser = {
      id: 1,
      name: 'Demo Student Administrator',
      role: 'admin'
    };

    const token = jwt.sign(demoUser, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1h'
    });

    return res.json({
      message: 'Demo token generated successfully.',
      token
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
