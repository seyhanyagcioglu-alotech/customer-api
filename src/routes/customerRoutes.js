const express = require('express');
const CustomerController = require('../controllers/CustomerController');

/**
 * Customer Routes
 * Defines API endpoints for customer operations
 */
const router = express.Router();
const customerController = new CustomerController();

/**
 * @route GET /api/customers
 * @desc Get all customers
 * @access Public
 */
router.get('/', customerController.getAllCustomers);

/**
 * @route GET /api/customers/random
 * @desc Get a random customer
 * @access Public
 */
router.get('/random', customerController.getRandomCustomer);

/**
 * @route GET /api/customers/:id
 * @desc Get customer by ID
 * @access Public
 */
router.get('/:id', customerController.getCustomerById);

module.exports = router;
