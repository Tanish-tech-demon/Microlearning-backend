const axios = require('axios');
const xml2js = require('xml2js');
const bcrypt = require('bcrypt');
const User = require('../Model/userModel.js');
const jwt = require('jsonwebtoken');

module.exports = {
  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      // Check for required fields
      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
      }

      // Find user by email
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(404).json({ message: 'User not found.' });
      }

      // Compare password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid credentials.' });
      }

      // Create JWT token
      const token = jwt.sign(
        { userId: user._id, email: user.email, role: user.role },
        'mysecretkey',
        { expiresIn: '7d' }
      );

      res.status(200).json({
        message: 'Login successful.',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          token: token
        }
      });
    } catch (error) {
      console.error('Login Error:', error);
      res.status(500).json({ message: 'Server error during login.' });
    }
  },
  register: async (req, res) => {
    try {
      const { name, email, password, role } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ message: 'Name, email, and password are required.' });
      }
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'Email already in use.' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = new User({
        name,
        email,
        password: hashedPassword,
        role: role || 'user'
      });

      const saveUser = await newUser.save();

      res.status(200).json({
        success: true,
        message: 'User registered successfully.',
        data: saveUser
      });
    } catch (error) {
      console.error('Register Error:', error);
      res.status(500).json({ message: 'Server error during registration.' });
    }
  },

  getUserDetails: async (req, res) => {
    try {
      const { userId } = req.body;

      if (!userId) {
        return res.status(400).json({ message: 'User ID is required.' });
      }

      const userDetails = await User.findById(userId).select('-password');

      if (!userDetails) {
        return res.status(404).json({ message: 'User not found.' });
      }

      return res.status(200).json({
        message: 'Successfully retrieved user details.',
        data: userDetails,
      });
    } catch (error) {
      console.error('Error in getUserDetails:', error);
      return res.status(500).json({ message: 'Server error while fetching user details.' });
    }
  }

  //Get User Profile
  //getProfile: async (req, res) => {
    //try {
      //const user = await User.findById(req.user.id).select("-password");
      //if (!user) {
        //return res.status(404).json({ message: "User not found" });
      //}
      //res.json(user);
    //} catch (error) {
      //res.status(500).json({ message: "Server error" });
    //}
  //}

};
