const db=require('../config/db');

exports.create= (req,res) => {
    const { category_id, name, price, stock } = req.body;
    

    db.query("INSERT INTO product(category_id,name,price,stock) VALUES(?,?,?,?)",
        [category_id, name, price, stock],
        err => err ? res.json(err) : res.json("product added")
    );
};

exports.getAll = (req,res) => {
    db.query("SELECT id,category_id, name, price, stock FROM product ",
        (err,data)=> res.json(data)
    );
};

exports.update =(req,res) => {
    db.query("UPDATE product SET stock=?,price=? WHERE category_id=? ",
    [req.body.stock,req.body.price,req.params.category_id],
    ()=>res.json("updated")
    );
};

exports.delete = (req, res) => {
  db.query("DELETE FROM product WHERE id=?",
    [req.params.id],
    () => res.json("Deleted"));
};