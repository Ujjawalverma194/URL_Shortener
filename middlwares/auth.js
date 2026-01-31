const { getUserId } = require("../Service/auth")


const checkAuthentication = (req, res, next) => {
    const tokencookie = req.cookies?.uid;
    req.user=null;
    if (!tokencookie ) {
        return next();
    }
    const token=tokencookie;
    const user = getUserId(token)
    req.user = user;
    return next();

}
// ADMIN , NORMAL_USER
const restirctTo = (roles = []) => {
    return function (req, res, next) {
        if (!req.user) {
            return res.redirect("/login");
        }
        if (!roles.includes(req.user.role)) {
            return res.end("UnAuthorized")

        }
        return next();
    }
}

module.exports = {
    checkAuthentication,
    restirctTo
}