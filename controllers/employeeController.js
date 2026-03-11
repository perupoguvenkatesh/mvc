const Employee = require("../models/employeeModel");

exports.createEmployee = (req, res) => {
  const data = req.body;

  Employee.createEmployee(data, (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.send("Employee Added Successfully");
    }
  });
};

exports.getEmployees = (req, res) => {

  Employee.getEmployees((err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(result);
    }
  });
};
  exports.getEmployeeById = (req, res) => {

  const id = req.params.id;

  Employee.getEmployeeById(id, (err, result) => {

    if(err){
        res.status(500).send(err);
    }
    else{
        res.json(result);
    }

  });

};



