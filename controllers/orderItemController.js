const db=require('../config/db');


exports.create = (req, res) => {
    const { order_id, product_id, quantity } = req.body;
    db.query(
        `INSERT INTO orderitem(order_id, product_id, quantity, unitPrice)
         SELECT ?, ?, ?, price FROM product WHERE id = ?`,
        [order_id, product_id, quantity, product_id],
        (err, result) => {
            if (err) return res.json(err);
            db.query(
                "UPDATE `order` SET totalAmount = totalAmount + (? * (SELECT price FROM product WHERE id=?)) WHERE id=?",
                [quantity, product_id, order_id],
                (err2) => {
                    if (err2) return res.json(err2);
                    res.json("order item added & order updated");
                }
            );
        }
    );
};

exports.getAll=(req,res)=>{
    db.query("SELECT * FROM orderitem",
        (err,data)=>res.json(data)
    );
};

exports.update=(req,res)=>{
    db.query("UPDATE orderitem SET quantity=? WHERE id=?",
        [req.body.quantity,req.params.id],
        ()=>res.json("order item updated")
    );
};

exports.delete=(req,res)=>{
    db.query("DELETE orderitem WHERE ID=?",
        [req.params.id],
        ()=>res.json("order item deleted")
    );
};