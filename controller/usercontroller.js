const User = require("../models/schema");
var moment = require("moment");


const user_get_index=(req, res) => {
  User.find()
    .then((result) => {
      res.render("index", { arr: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
}

const user_get_view=(req, res) => {
  User.findById(req.params.id)
    .then((result) => {
      res.render("user/view", { obj: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
}
const user_get_edit= (req, res) => {
  User.findById(req.params.id)
    .then((result) => {
      res.render("user/edit", { obj: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
}
const user_serch_post= (req, res) => {
  const text = req.body.searchtext.trim();
  User.find({
    $or: [
      { firstName: text },
      { lastName: text },
      { Country: text },
    ],
  })
    .then((result) => {
      console.log(result);
      res.render("user/search", { arr: result, moment: moment });
    })
    .catch((err) => {
      console.log(err);
    });
}
const user_edit_delete=(req, res) => {
  User.findByIdAndDelete(req.params.id)
    .then(() => {
      res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
    });
}
const user_edit_put=(req, res) => {
  User.findByIdAndUpdate(req.params.id, req.body)
    .then(() => {
      res.redirect("/");
    })
    .catch((err) => {
      console.log(err);
    });
}
module.exports= {user_get_index,user_get_view,user_get_edit,user_serch_post,user_edit_delete, user_edit_put}