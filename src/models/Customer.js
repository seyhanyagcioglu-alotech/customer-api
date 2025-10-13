/**
 * Customer Model
 * Represents the customer entity structure
 */
class Customer {
  constructor(id, name, email, phone, address, registrationDate) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.phone = phone;
    this.address = address;
    this.registrationDate = registrationDate;
  }

  /**
   * Validates customer data
   * @returns {boolean} - True if valid, false otherwise
   */
  isValid() {
    return (
      this.id &&
      this.name &&
      this.email &&
      this.phone &&
      this.address &&
      this.registrationDate
    );
  }

  /**
   * Returns customer as JSON object
   * @returns {Object} - Customer object
   */
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      phone: this.phone,
      address: this.address,
      registrationDate: this.registrationDate
    };
  }
}

module.exports = Customer;
