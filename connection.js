const mongoose=require('mongoose');
require('dotenv').config();//to require connection string from .env
const mongo_url=process.env.MONGO_URL
const connectDB=async()=>{
    try{
        await mongoose.connect(mongo_url,{
            useNewUrlParser:true,
            useUnifiedTopology:true,
        });
        console.log('mongoDB connected...')
    }catch(err){
        console.log(err)
        process.exit(1);
    }
};
module.exports=connectDB;

