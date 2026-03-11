const db = require("../config/db");

const Employee = {

  createEmployee: (data, callback) => {
    const sql = "INSERT INTO nodemailer (name,email,password) VALUES (?,?,?)";
    db.query(sql, [data.name, data.email, data.password], callback);
  },

  getEmployees: (callback) => {
    const sql = "SELECT * FROM nodemailer";
    db.query(sql, callback);
  },
  getEmployeeById: (id, callback) => {
    const sql = "SELECT * FROM nodemailer WHERE id = ?";
    
    db.query(sql, [id], callback);
  },

};

module.exports = Employee;