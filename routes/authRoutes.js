const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const validate = require('../middleware/validate');
const { registerValidation } = require('../validations/authValidation');

router.post(
    '/register',
    registerValidation,   
    validate,            
    authController.register 
);

router.post('/login', authController.login);

module.exports = router;