const db = require('../config/db');

exports.getAll = (req, res) => {
  db.query(`
    SELECT customer.id, user.name, user.email, customer.shippingAddress
    FROM customer
    JOIN user ON customer.id = user.id
  `, (err, data) => res.json(data));
};