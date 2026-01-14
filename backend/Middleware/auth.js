const jwt = require('jsonwebtoken')
require('dotenv').config()

function auth(req,res,next){
    if(!req.headers.authorization){
        res.status(400).send({msg:"token not found"})
    }
    console.log(req.headers.authorization,"***********?????????????????")
    token = req.headers.authorization
    if(token.startsWith('Bearer')){
        console.log(token,"_________Token_______")
        token = token.split(' ')[1]
        console.log(token, "after removing bearer")

        decoded = jwt.decode(token, process.env.SECREAT_KEY)
        console.log("--------decoded---------",decoded)
        req.user = decoded
    next()

    }else{
        res.status(400).send({msg:"auth hearer bearer missing",success:false})
    }

}

function doctor(req,res,next){
    if(req.user.role == 'Doctor'){
        next()
    }else{
        res.status(200).send({msg:"you are not authorized"})
    }
}


// middleware/auth.js

function admin(req, res, next) {
  console.log("ADMIN MIDDLEWARE — role:", req.user.role);

  if (req.user.role !== "Admin") {
    return res.status(403).send({ msg: "Access denied", success: false });
  }

  next();
}

module.exports = { auth, doctor, admin };



module.exports = { auth, doctor, admin };

