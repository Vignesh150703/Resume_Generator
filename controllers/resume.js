var path = require('path');
const User = require('../models/user')
const bcrypt = require('bcrypt')
exports.getIndex = (req, res, next) => {
    // './views/index'
    res.sendFile(path.resolve('./views/index.html'))
}
exports.getSignup = (req, res, next) => {
    // './views/index'
    res.sendFile(path.resolve('./views/signup.html'))
}
exports.postSignup = (req, res, next) => {
    // './views/index'
    const name = req.body.name
    const email = req.body.email
    const password = req.body.password

    bcrypt.hash(password, 12).then(hashedPassword => {
        const user = new User({
            username: name,
            email: email,
            password: hashedPassword
        })
        console.log("user created success fully");
        return user.save()
    }).then(result => res.redirect('/login')).catch(err => console.log(err))

}
exports.getLogin = (req, res, next) => {
    // './views/index'
    res.sendFile(path.resolve('./views/login.html'))
}
exports.postLogin = (req, res, next) => {
    // './views/index'
    const email = req.body.email
    const password = req.body.password
    console.log("reached");
    User.findOne({email: email}).then(user => {
        if(!user){
            console.log("no user found");
            return res.redirect('/login')
        }
        bcrypt.compare(password, user.password).then(Matched =>{
            if(Matched){
                console.log("Logged in successfully")
                return res.redirect('/home')
            }
            return res.redirect('/login')
        }).catch(err => console.log(err))
    })
}
// exports.postLogin = (req, res, next) => {
//     // './views/index'
//     res.sendFile(path.resolve('./views/login.html'))
// }
exports.getHome = (req, res, next) => {
    // './views/index'
    res.sendFile(path.resolve('./views/homepage.html'))
}