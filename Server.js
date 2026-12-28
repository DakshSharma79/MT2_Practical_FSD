// Q2. Express.js Server using fs Module
// Create a simple Express.js server that serves different HTML pages using the fs module. Create the following routes:
// - / – Display Welcome page.
// - /services – Display Services page.
// - /gallery – Display Gallery page.
// Create a separate HTML file for each route.


const express = require('express');
const app = express();

app.use(express.json());

// Array to store employee records
let employees = [
    { id: 1, name: "Utkarsh", salary: 30000 },
    { id: 2, name: "Rahul", salary: 40000 }
];

app.get('/employees', (req, res) => {
    res.json(employees);
});

// POST
app.post('/employees', (req, res) => {
    const employee = req.body;
    employees.push(employee);

    res.send("Employee added successfully");
});

// PUT
app.put('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (employee) {
        employee.name = req.body.name;
        employee.salary = req.body.salary;

        res.send("Employee updated successfully");
    } else {
        res.send("Employee not found");
    }
});

// DELETE
app.delete('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);

    employees = employees.filter(emp => emp.id !== id);

    res.send("Employee deleted successfully");
});

app.listen(3000, () => {
    console.log("Server running on port http://localhost:3000/employees");
});