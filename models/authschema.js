const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const bcrypt = require('bcrypt');
const authusers = new Schema({
 username:String,
 password:String,
 email:String,
 
},{ timestamps: true }
);
authusers.pre("save", async function (next) {
  //salt=الشفره ال بتروح مكان الباسورد
 const salt = await bcrypt.genSalt();
 // this=req.body البيانات ال بتروح للمودل ال هي schema 
 this.password = await bcrypt.hash(this.password, salt);
 next();
});
// Create a model based on that schema
const Auth = mongoose.model("Authuser", authusers);
module.exports = Auth;
