const Customer = require('../models/Customer');
const customersData = require('../data/customers.json');

/**
 * CustomerService - Business Logic Layer
 * Implements Single Responsibility Principle
 * Handles all customer-related business operations
 */
class CustomerService {
  constructor() {
    this.customers = this.loadCustomers();
  }

  /**
   * Loads customers from static data and converts to Customer instances
   * @returns {Array<Customer>} - Array of Customer objects
   */
  loadCustomers() {
    return customersData.map(customerData => 
      new Customer(
        customerData.id,
        customerData.name,
        customerData.email,
        customerData.phone,
        customerData.address,
        customerData.registrationDate
      )
    );
  }

  /**
   * Gets all customers
   * @returns {Array<Customer>} - All customers
   */
  getAllCustomers() {
    return this.customers.map(customer => customer.toJSON());
  }

  /**
   * Gets a random customer
   * @returns {Customer|null} - Random customer or null if no customers exist
   */
  getRandomCustomer() {
    if (this.customers.length === 0) {
      return null;
    }

    const randomIndex = Math.floor(Math.random() * this.customers.length);
    return this.customers[randomIndex].toJSON();
  }

  /**
   * Gets customer by ID
   * @param {number} id - Customer ID
   * @returns {Customer|null} - Customer or null if not found
   */
  getCustomerById(id) {
    const customer = this.customers.find(c => c.id === parseInt(id));
    return customer ? customer.toJSON() : null;
  }

  /**
   * Gets total number of customers
   * @returns {number} - Total customer count
   */
  getCustomerCount() {
    return this.customers.length;
  }

  /**
   * Validates if customers data is loaded correctly
   * @returns {boolean} - True if data is valid
   */
  isDataValid() {
    return this.customers.every(customer => customer.isValid());
  }
}

module.exports = CustomerService;
