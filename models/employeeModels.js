const mongoose=require('mongoose');
const employeeSchema=new mongoose.Schema({
    EmployeeName:{type:String,required:true},
    EmployeeDesignation:String,
    EmployeeLocation:String,
    salary:Number

});

module.exports=mongoose.model('employees',employeeSchema)
