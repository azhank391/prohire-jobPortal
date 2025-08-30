
const bcrypt = require("bcrypt");
const User  = require("../models").User;
const jwt = require("jsonwebtoken");
const Jwt_Secret = "my_secret_key"; // Replace with your own secret key
const register = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    //hash the passsword
    const hashedPassword = await bcrypt.hash(password,10);

    // Create and save new user
    const newUser = await User.create({
      firstName,
      lastName,
      email,
      phone: req.body.phone || null, // Optional field, can be null
      password: hashedPassword,
      role: "User", // Default role
    });
    return res.status(201).json({ message: "User registered successfully", newUser });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error registering user", error });
  }
};
const login = async (req,res) => {
  const {email,password} = req.body;
  try {
    //check if user exist in the db
    //check email
    const existingUser = await User.findOne({where:{email}}); 
    if(!existingUser){
      return res.status(400).json({message:"Invalid Email or Password"});
    }

    const isMatch = await bcrypt.compare(password, existingUser.password);
    //compare hashed password with the password provided by the user
    //if password is not correct
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid Email or Password" });
    }

    //generate token with role included
    const authToken = jwt.sign({ 
      id: existingUser.id, 
      email: existingUser.email,
      role: existingUser.role // Include the role in JWT
    }, Jwt_Secret, {
      expiresIn:"1h"
    });

    // Return user info without sensitive data and token
    const userResponse = {
      id: existingUser.id,
      email: existingUser.email,
      role: existingUser.role
    };

    res.status(200).json({
      message: "Login Successful",
      user: userResponse,
      authToken
    });

  } catch(error) {
    console.log(error);
    res.status(500).json({message:"Error logging in",error});
  }
};

// export the functions
module.exports = {
    register,
    login
};