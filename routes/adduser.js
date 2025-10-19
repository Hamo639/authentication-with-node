const express = require("express");
const router = express.Router();
const User = require("../models/schema");
const{ requireauth} = require("../middleware/middleware");

router.get("/user/add.html", requireauth, (req, res) => {
  User.find()
    .then(() => {
      res.render("user/add");
    })
    .catch((err) => {
      console.log(err);
    });
});

router.post("/user/add.html", requireauth, (req, res) => {
  res.redirect("/home");
  User.create(req.body)
    .then(() => {
     return res.redirect("/home");
    })
    .catch((err) => {
      console.log(err);
    });
});
module.exports = router;
