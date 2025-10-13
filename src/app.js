const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const customerRoutes = require('./routes/customerRoutes');

/**
 * Customer API Application
 * Main Express application setup
 */
class App {
  constructor() {
    this.app = express();
    this.port = process.env.PORT || 3000;
    
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  /**
   * Initialize middlewares
   */
  initializeMiddlewares() {
    // Security middleware
    this.app.use(helmet());
    
    // CORS middleware
    this.app.use(cors({
      origin: process.env.CORS_ORIGIN || '*',
      methods: ['GET', 'POST', 'PUT', 'DELETE'],
      allowedHeaders: ['Content-Type', 'Authorization']
    }));

    // Logging middleware
    this.app.use(morgan('combined'));

    // Body parsing middleware
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true }));
  }

  /**
   * Initialize routes
   */
  initializeRoutes() {
    // Health check endpoint
    this.app.get('/', (req, res) => {
      res.status(200).json({
        success: true,
        message: 'Customer API çalışıyor!',
        version: '1.0.0',
        timestamp: new Date().toISOString(),
        endpoints: {
          'GET /api/customers': 'Tüm müşterileri getir',
          'GET /api/customers/random': 'Rastgele bir müşteri getir',
          'GET /api/customers/:id': 'ID\'ye göre müşteri getir'
        }
      });
    });

    // API routes
    this.app.use('/api/customers', customerRoutes);

    // 404 handler
    this.app.use('*', (req, res) => {
      res.status(404).json({
        success: false,
        message: 'Endpoint bulunamadı',
        path: req.originalUrl,
        method: req.method,
        timestamp: new Date().toISOString()
      });
    });
  }

  /**
   * Initialize error handling
   */
  initializeErrorHandling() {
    this.app.use((error, req, res, next) => {
      console.error('Unhandled Error:', error);
      
      res.status(error.status || 500).json({
        success: false,
        message: 'Sunucu hatası',
        error: process.env.NODE_ENV === 'production' ? 'Bir hata oluştu' : error.message,
        timestamp: new Date().toISOString()
      });
    });
  }

  /**
   * Start the server
   */
  listen() {
    this.app.listen(this.port, () => {
      console.log(`🚀 Customer API ${this.port} portunda çalışıyor!`);
      console.log(`📋 API Dokümantasyonu: http://localhost:${this.port}/`);
      console.log(`👥 Müşteriler: http://localhost:${this.port}/api/customers`);
      console.log(`🎲 Rastgele müşteri: http://localhost:${this.port}/api/customers/random`);
    });
  }
}

// Create and start the application
const app = new App();
app.listen();

module.exports = app;
