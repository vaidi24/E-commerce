const db = require('../config/db');
const bcrypt = require('bcrypt');

exports.create = (req, res) => {
  const { name, email, password } = req.body;
  const hash = bcrypt.hashSync(password, 10);

  db.query("INSERT INTO user(name,email,password) VALUES(?,?,?)",
    [name, email, hash],
    err => err ? res.json(err) : res.json("User added"));
};

exports.getAll = (req, res) => {
  db.query("SELECT id,name,email FROM user",
    (err, data) => res.json(data));
};

exports.update = (req, res) => {
  db.query("UPDATE user SET name=? WHERE id=?",
    [req.body.name, req.params.id],
    () => res.json("Updated"));
};

exports.delete = (req, res) => {
  db.query("DELETE FROM user WHERE id=?",
    [req.params.id],
    () => res.json("Deleted"));
};