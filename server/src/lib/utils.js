const validator = require('validator');


function validateSignup(req) {
    const {
        name,
        email,
        password,
    } = req.body;

    if (!name) {
        throw new Error("Name is required")
    } else if (!validator.isEmail(email)) {
        throw new Error("Invalid Email Address!")
    } else if (!validator.isStrongPassword(password)) {
        throw new Error("Password is not strong enough")
    }

}


function validateLogin(req) {
    const { email, password } = req.body;

    if (!email || !password) {
        throw new Error("Email and Password are required")
    }

    if (!validator.isEmail(email)) {
        throw new Error("Invalid Email Address!")
    }
}



module.exports = {
    validateSignup,
    validateLogin
}