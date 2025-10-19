var jwt = require("jsonwebtoken");
const Auth = require("../models/authschema");

// بتاعه ولا لا jwt  دي فانكشن بتأكد منها ان الشخص عمل تسجيل دخول واتخزن
const requireauth = (req, res, next) => {
  const token = req.cookies.jwt;
  if (token) {
    jwt.verify(token, "hamo", (err) => {
      if (err) {
        res.redirect("/login");
      } else next();
    });
  } else {
    res.redirect("/login");
  }
};
const checkIfUser = (req, res, next) => {
  const token = req.cookies.jwt;
  if (token) {
    jwt.verify(token, "hamo", async (err, decoded) => {
      if (err) {
        //res.locals=دي بترسل بيانات داخل الصفحه ال بستخدم فيها الفانكشن دي
        //user=ده المتغير ال متخزن جواه كل البيانات بتاعت ال يوزر
        res.locals.user = null;
        next();
      } else {
        //decoded=jwt البيانات ال موجوده في
        const currentUser = await Auth.findById(decoded.id);
        //res.locals=دي بترسل بيانات داخل الصفحه ال بستخدم فيها الفانكشن دي
        //user=ده المتغير ال متخزن جواه كل البيانات بتاعت ال يوزر
        res.locals.user = currentUser;
        console.log(currentUser);
        next();
      }
    });
  } else {
    res.locals.user = null;
    next();
  }
};
module.exports = { requireauth, checkIfUser };
