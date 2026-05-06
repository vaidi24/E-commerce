const db = require('../config/db');

exports.create = (req, res) => {
  const { customer_id, items } = req.body;

  db.query(
    "INSERT INTO `order` (customer_id, createdAt, status, totalAmount) VALUES (?, NOW(), 'pending', 0)",
    [customer_id],
    (err, result) => {
      const orderId = result.insertId;

      let total = 0;

      items.forEach(item => {
        db.query("SELECT price FROM product WHERE id=?",
          [item.product_id],
          (err, data) => {
            const price = data[0].price;
            total += price * item.quantity;

            db.query(
              "INSERT INTO orderitem(order_id,product_id,quantity,unitPrice) VALUES (?,?,?,?)",
              [orderId, item.product_id, item.quantity, price]
            );
          });
      });

      setTimeout(() => {
        db.query("UPDATE `order` SET totalAmount=? WHERE id=?",
          [total, orderId]);
        res.json({ message: "Order created", total });
      }, 500);
    }
  );
};

exports.getAll = (req, res) => {
  db.query("SELECT * FROM `order`",
    (err, data) => res.json(data));
};