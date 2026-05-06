const db=require('../config/db');

exports.create= (req,res)=>{
    const {cart_id,product_id,quantity}=req.body;
    db.query(
        `INSERT INTO cartitem(cart_id, product_id, quantity, unitPrice)
         SELECT ?, ?, ?, price FROM product WHERE id = ?`,
        [cart_id, product_id, quantity, product_id],
        err=> err? res.json(err): res.json("cart item added")
    );
};

exports.getAll=(req,res)=>{
    db.query("SELECT * from cartitem",
        (err,data)=>res.json(data)
    );
};

exports.update=(req,res)=>{
    db.query("UPDATE cartitem SET quantity=? WHERE id=?",
        [req.body.quantity,req.params.id],
        ()=>res.json("updated")
    );
};

exports.delete=(req,res)=>{
    db.query("DELETE from cartitem WHERE id=?",
        [req.params.id],
        ()=>res.json("deleted cart item")
    );
};
