const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const users = new Schema({
  firstName: String,
  lastName:String,
  Email:String,
  Telephone:Number,
  Age:Number,
  Country:String,
  Gender:String,
 
},{ timestamps: true }
);
// Create a model based on that schema
const User = mongoose.model("customer", users);
module.exports = User;
