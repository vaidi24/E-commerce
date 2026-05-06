const db = require('../config/db');

exports.create=(req,res)=>{
    db.query("INSERT INTO category(name,description) VALUES(?,?)",
        [req.body.name,req.body.description],
        err=> err? res.json(err):res.json("category created")
    );
};

exports.getAll=(req,res)=>{
    db.query(" SELECT * FROM category",
        (err,data)=>res.json(data)
    );
};

exports.update=(req,res)=>{
    db.query("UPDATE category SET name=? WHERE id=?",
        [req.body.name,req.params.id],
        ()=>res.json("category updated ")
    );
};

exports.delete=(req,res)=>{
    db.query("DELETE FROM category WHERE id=?",
        [req.params.id],
        ()=>res.json("category deleted")
    );
};