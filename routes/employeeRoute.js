const express = require('express');
const router = express.Router();
const empModel = require('../models/employeeModels');

router.use(express.json());
router.use(express.urlencoded({ extended: true }));

module.exports = function(nav) {

    router.get('/', async (req, res) => {
        const emps = await empModel.find();
        res.render("home", {
            title: 'Employee List',
            data: emps,
            nav
        });
    });

    router.get('/form', (req, res) => {
        res.render("addemployee", {
            title: 'Add Employee',
            nav
        });
    });

router.post("/add", async (req, res) => {
    try {
        const newEmp = new empModel(req.body);
        await newEmp.save();                 
        res.redirect('/basic');                
    } catch (err) {
        console.error(err);
        res.status(500).send("Error saving employee");
    }
});

    router.get('/edit/:id', async (req, res) => {
        try {
            const employee = await empModel.findById(req.params.id);
            res.render('edit', {
                title: "Edit Employee",
                data: employee,
                id: employee._id,
                nav
            });
        } catch (err) {
            res.status(500).send("Error fetching employee: " + err.message);
        }
    });

    router.put('/update/:id', async (req, res) => {
        try {
            await empModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
            res.redirect('/basic');
        } catch (err) {
            res.status(500).send("Error updating employee: " + err.message);
        }
    });

    router.delete('/delete/:id', async (req, res) => {
        try {
            await empModel.findByIdAndDelete(req.params.id);
            res.redirect('/basic');
        } catch (err) {
            res.status(500).send("Error deleting employee: " + err.message);
        }
    });

    return router;
};




