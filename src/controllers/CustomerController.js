const CustomerService = require('../services/CustomerService');

/**
 * CustomerController - Presentation Layer
 * Handles HTTP requests and responses
 * Implements Dependency Injection principle
 */
class CustomerController {
  constructor() {
    this.customerService = new CustomerService();
    
    // Bind methods to maintain 'this' context
    this.getAllCustomers = this.getAllCustomers.bind(this);
    this.getRandomCustomer = this.getRandomCustomer.bind(this);
    this.getCustomerById = this.getCustomerById.bind(this);
  }

  /**
   * GET /api/customers
   * Returns all customers
   */
  async getAllCustomers(req, res) {
    try {
      const customers = this.customerService.getAllCustomers();
      
      res.status(200).json({
        success: true,
        message: 'Tüm müşteriler başarıyla getirildi',
        data: customers,
        count: customers.length,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      this.handleError(res, error, 'Müşteriler getirilirken hata oluştu');
    }
  }

  /**
   * GET /api/customers/random
   * Returns a random customer
   */
  async getRandomCustomer(req, res) {
    try {
      const randomCustomer = this.customerService.getRandomCustomer();
      
      if (!randomCustomer) {
        return res.status(404).json({
          success: false,
          message: 'Hiç müşteri bulunamadı',
          data: null,
          timestamp: new Date().toISOString()
        });
      }

      res.status(200).json({
        success: true,
        message: 'Rastgele müşteri başarıyla getirildi',
        data: randomCustomer,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      this.handleError(res, error, 'Rastgele müşteri getirilirken hata oluştu');
    }
  }

  /**
   * GET /api/customers/:id
   * Returns customer by ID
   */
  async getCustomerById(req, res) {
    try {
      const { id } = req.params;
      const customer = this.customerService.getCustomerById(id);
      
      if (!customer) {
        return res.status(404).json({
          success: false,
          message: `ID: ${id} olan müşteri bulunamadı`,
          data: null,
          timestamp: new Date().toISOString()
        });
      }

      res.status(200).json({
        success: true,
        message: 'Müşteri başarıyla getirildi',
        data: customer,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      this.handleError(res, error, 'Müşteri getirilirken hata oluştu');
    }
  }

  /**
   * Error handling utility method
   * @param {Object} res - Express response object
   * @param {Error} error - Error object
   * @param {string} message - Custom error message
   */
  handleError(res, error, message) {
    console.error('CustomerController Error:', error);
    
    res.status(500).json({
      success: false,
      message: message,
      error: process.env.NODE_ENV === 'production' ? 'Sunucu hatası' : error.message,
      timestamp: new Date().toISOString()
    });
  }
}

module.exports = CustomerController;
