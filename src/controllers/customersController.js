const db = require('../../db');

class CustomersController {
  async getCustomers(req, res) {
    try {
      const customers = await db.query(`
      SELECT full_name, email, id FROM customers
      ORDER BY id;`);
      res.json(customers.rows);
    } catch (error) {
      console.log(error);
    }
  }
  async getCustomerById(req, res) {
    try {
      const {
        params: { id },
      } = req;
      const customer = await db.query(
        `
        SELECT full_name, email, phone, id
        FROM customers
        WHERE id=$1`,
        [id]
      );
      if (customer.rows.length > 0) {
        res.json(customer.rows[0]);
      } else {
        res.status(404);
        res.send('Customer is not found');
      }
    } catch (error) {
      console.log(error);
    }
  }
  async createCustomer(req, res) {
    try {
      const { full_name, email, phone, password} = req.body;
      const newCustomer = await db.query(
        `
        INSERT INTO customers (full_name, email, phone, password)
        VALUES 
        ($1, $2, $3, $4)
         RETURNING full_name, email, phone, id`,
        [full_name, email, phone, password]
      );
      res.json(newCustomer.rows[0]);
    } catch (error) {
      console.log(error);
    }
  }
  async updateCustomer(req, res) {
    try {
      const { full_name, email, phone, password, id } = req.body;
      const updatedCustomer = await db.query(
        `
        UPDATE customers SET full_name=$1, email=$2, phone=$3, password=$4
        WHERE id=$5
        RETURNING full_name, email, phone, id`,
        [full_name, email, phone, password, id]
      );
      if (updatedCustomer.rows.length > 0) {
        res.json(updatedCustomer.rows[0]);
      } else {
        res.status(404);
        res.send('Customer is not found');
      }
    } catch (error) {
      console.log(error);
    }
  }
  async deleteCustomer(req, res) {
    try {
      const {
        params: { id },
      } = req;
      const delCustomer = await db.query(
        `
        DELETE from customers
        WHERE id=$1
        RETURNING full_name, email, phone, id; `,
        [id]
      );
      if (delCustomer.rows.length > 0) {
        res.json(delCustomer.rows[0]);
      } else {
        res.status(404);
        res.send('Customer is not found');
      }
    } catch (error) {
      console.log(error)
    }
  }
}

module.exports = new CustomersController();
