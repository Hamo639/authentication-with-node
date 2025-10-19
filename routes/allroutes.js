const express = require("express");
const router = express.Router();
const User = require("../models/schema");
const Auth = require("../models/authschema");
const Usercontroler = require("../controller/usercontroller");
var moment = require("moment");
const bcrypt = require("bcrypt");
var jwt = require("jsonwebtoken");
const { requireauth } = require("../middleware/middleware");
const { checkIfUser } = require("../middleware/middleware");
const { check, validationResult } = require("express-validator");
//ال اراي دي بتتأكد اني بكتب الايميل والباسورد بشكل صحيح ولا لا 
const validate = [
  check("email", "Please provide a valid email").isEmail(),
  check(
    "password",
    "Password must be at least 8 characters with 1 upper case letter and 1 number"
  ).matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/),
];

router.get(/.*/, checkIfUser);
//Get
router.get("/signout", (req, res) => {
  res.cookie("jwt", "", { maxAge: 1 });
  res.redirect("/");
});
router.get("/login", (req, res) => {
  res.render("auth/login");
});

router.get("/", (req, res) => {
  res.render("welcome");
});
router.get("/signup", (req, res) => {
  res.render("auth/signup");
});

router.get("/home", requireauth, Usercontroler.user_get_index);

router.get("/index.html", (req, res) => {
  res.send("<h1>تم ارسال البيانات بنجاح</h1>");
});
router.get("/view/:id", requireauth, Usercontroler.user_get_view);
router.get("/edit/:id", requireauth, Usercontroler.user_get_edit);
//Post
router.post("/signup", validate, async (req, res) => {
  // check validation (email & password)

  const objarray = validationResult(req);
  if (objarray.errors.length > 0) {
    return res.json({ objarr: objarray.errors });
  }
  // check if the email already exist
  const checkemail = await Auth.findOne({ email: req.body.email });
  if (checkemail) {
    return res.json({ existemail: "email already use" });
  } else {
    // create new user and login
    const signupemail = await Auth.create(req.body);
    try {
      var token = jwt.sign({ id: signupemail._id }, "hamo");
      res.cookie("jwt", token, { httpOnly: true, maxAge: 86400000 });
      return res.json({ id: signupemail._id });
    } catch (error) {
      console.log(error);
    }
  }
});
//cheack email and password in page login
router.post("/login", async (req, res) => {
  try {
    const emaill = req.body.email;
    const passwordd = req.body.password;

    const useremail = await Auth.findOne({ email: emaill });

    if (useremail == null) {
      return res.json({ emailnotfound: "email not found" });
    } else {
      //match= دي بعمل مقارنه بين الباسورد ال بكتبه والباسورد ال متخزن ف قاعده البيانات عشان هو بيبقي متخزن بشفره
      const match = await bcrypt.compare(passwordd, useremail.password);
      if (match) {
        console.log("correct email and password");
        var token = jwt.sign({ id: useremail._id }, "hamo");
        res.cookie("jwt", token, { httpOnly: true, maxAge: 86400000 });
        return res.json({id:useremail._id})
      } else {
        return res.json({ passwordwrong: "password wrong" });
      }
    }
  } catch (error) {
    console.log(error);
  }
});
router.post("/search", Usercontroler.user_serch_post);
//Delete
router.delete("/edit/:id", Usercontroler.user_edit_delete);
//Update
router.put("/edit/:id", Usercontroler.user_edit_put);

module.exports = router;
