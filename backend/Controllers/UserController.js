const User = require('../models/Usermodel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
require('dotenv').config()

BASEURL = 'http://localhost:7004/uploads/'


const register = async (req, res) => {
  console.log(req.body);
  let { name, email, password, contactNumber, address,  } = req.body;
  let imagePath = req.file ? req.file.filename : null;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .send({ msg: "Email already registered", success: false });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user with hashed password
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      contactNumber,
      address,
      imagePath,
    });

    res.status(201).send({
      msg: "Registered successfully",
      success: true,
      user: newUser,
    });

  } catch (error) {
    console.error(error);
    res.status(500).send({ msg: "Server Error", success: false });
  }
};



const login = async (req, res) => {
  console.log(req.body);
  const { email, password } = req.body;

  try {
    const loggedUser = await User.findOne({ email });
    console.log(loggedUser, "loggeduser");

    if (!loggedUser) {
      return res.status(400).send({ msg: "User Not found", success: false });
    }

    const isMatch = await bcrypt.compare(password, loggedUser.password);
    if (!isMatch) {
      return res
        .status(400)
        .send({ msg: "Password incorrect", success: false });
    }

    const payload = { id: loggedUser._id, role: loggedUser.role };

    const token = jwt.sign(
      payload,
      process.env.SECRET_KEY,  // ← must match your .env
      { expiresIn: "1d" }
    );

    return res
      .status(200)
      .send({ msg: "Logged in successfully", success: true, token });

  } catch (error) {
    console.error("Login route error:", error);
    return res.status(500).send({ msg: "Server Error", success: false });
  }
};

const getUserInfo = async (req, res) => {
  console.log(req.user, "In controller")

  try {
    // find user by ID and exclude the password
    const loggedUser = await User.findById(req.user.id).select("-password")

    // if you have an image, prepend BASEURL
    if (loggedUser && loggedUser.imagePath) {
      loggedUser.imagePath = BASEURL + loggedUser.imagePath
    }

    console.log('_____________', loggedUser)

    res.status(200).send({
      user: loggedUser,
      success: true
    })
  } catch (error) {
    console.error("GetUserInfo Error:", error)
    res.status(500).send({ msg: "Server Error", success: false })
  }
}

const doctorList = async (req, res) => {
  try {
    const doctors = await User.find({ role: "Doctor" })
      .select("-password")

    res.status(200).send({
      success: true,
      doctors
    })
  } catch (error) {
    res.status(500).send({ msg: "server error" })
  }
}


const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password')

    res.status(200).send({
      success: true,
      users
    })
  } catch (error) {
    res.status(500).send({ msg: "server error" })
  }
}

const updatePhoto = async (req, res) => {
  try {
    const userId = req.user.id;

    if (!req.file) {
      return res.status(400).send({
        success: false,
        msg: "No file uploaded"
      });
    }

    // get uploaded filename
    const imagePath = req.file.filename;

    // update user image path in DB
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { imagePath },
      { new: true }
    ).select("-password");

    // prepend BASEURL
    const fullPath = BASEURL + imagePath;

    res.status(200).send({
      success: true,
      msg: "Profile photo updated",
      user: { ...updatedUser.toObject(), imagePath: fullPath }
    });
  } catch (error) {
    console.error("Update Photo Error:", error);
    res.status(500).send({ success: false, msg: "Server error" });
  }
};


module.exports = { register, login, getUserInfo, doctorList, getAllUsers, updatePhoto }