const db = require('../config/db');

exports.create = (req, res) => {
  const { customer_id, product_id, rating, comment } = req.body;

  db.query(
    "INSERT INTO review(customer_id,product_id,rating,comment,createdAt) VALUES(?,?,?,?,NOW())",
    [customer_id, product_id, rating, comment],
    () => res.json("Review added")
  );
};

exports.getAll = (req, res) => {
  db.query("SELECT * FROM review",
    (err, data) => res.json(data));
};