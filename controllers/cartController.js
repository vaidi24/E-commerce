const db = require('../config/db');

exports.create = (req, res) => {
  db.query("INSERT INTO cart(customer_id) VALUES(?)",
    [req.body.customer_id],
    () => res.json("Cart created"));
};

exports.getAll = (req, res) => {
  db.query("SELECT * FROM cart",
    (err, data) => res.json(data));
};

exports.update = (req, res) => {
  db.query("UPDATE cart SET customer_id=? WHERE id=?",
    [req.body.customer_id, req.params.id],
    () => res.json("Updated"));
};

exports.delete = (req, res) => {
  db.query("DELETE FROM cart WHERE id=?",
    [req.params.id],
    () => res.json("Deleted"));
};