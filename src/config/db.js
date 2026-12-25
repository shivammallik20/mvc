const mongoose=require("mongoose");


const connectdb = async ()=>{
    await mongoose.connect("mongodb://0.0.0.0/testtest");
    console.log("mongodb connected");
};

module.exports = connectdb;
