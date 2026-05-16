const userModel = require('../models/userModel');
const productModel = require('../models/productModel');
const orderModel = require('../models/orderModel');
const authenticate = require('../middleware/auth');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const otpgenerator = require('../utils/otp');
const nodemailer = require('../config/nodemailer');

exports.getCurrentUser = async (req, res) => {
    try {
        const user = await userModel.findById(req.user.userID).populate('cart.product')
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.status(200).json({ user: user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password ,remember } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const user = await userModel.findOne({ email }).select('+password');
        if (!user) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }
        const token = jwt.sign({
            userID: user._id,
            email: user.email
        }, process.env.JWT_SECRET)
       const cookies = {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
       } 
       if(remember) {
        cookies.expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
       }
        res.cookie("token", token, cookies);

        res.status(200).json({ message: 'Login successful', user: user });


    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.register = async (req, res) => {
    try {
        const { userName, email, password, confirmPassword ,admin } = req.body;
        if (password !== confirmPassword) return res.status(400).json({ error: 'Passwords do not match' });
        if (userName.trim().length < 3 || userName.trim().length > 30) return res.status(400).json({ error: 'Invalid username' });
        if (email.trim().length < 3 || email.trim().length > 40 || !email.includes('@') || !email.includes('.')) return res.status(400).json({ error: 'Invalid email' });

        const existingUser = await userModel.findOne({ email });
        if (existingUser) return res.status(400).json({ error: 'Email already exists' });
        if(admin) {
            const adminUser = await userModel.findOne({ role: 'admin' });
            if (adminUser) return res.status(400).json({ error: 'Admin already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await userModel.create({
            userName,
            email,
            password: hashedPassword
        });
        if(admin) newUser.role = 'admin';
        await newUser.save();
        const token = jwt.sign({
            userID: newUser._id,
            email: newUser.email
        }, process.env.JWT_SECRET)
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
        })
        res.status(201).json({ message: 'Registration successful', user: newUser });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.logout = async (req, res) => {
    try {
        res.clearCookie('token');
        res.status(200).json({ message: 'Logout successful' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};


exports.getCart = async (req, res) => {
    try {
        const user = await userModel.findById(req.user.userID).populate('cart.product');
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.status(200).json({ cart: user.cart });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.getWishlist = async (req, res) => {
    try {
        const user = await userModel.findById(req.user.userID).populate('wishlist');
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.status(200).json({ wishlist: user.wishlist });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.getOrders = async (req, res) => {
    try {
        const user = await userModel.findById(req.user.userID)
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        const order = await orderModel.find({ user: user._id }).populate('products.product').sort({ createdAt: -1 });
        res.status(200).json({ orders: order });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.updateAddress = async (req, res) => {
    try {
        const { address } = req.body;
        const user = await userModel.findById(req.user.userID);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        if (address.isDefault === true) {
            user.address.forEach((address) => {
                if (address.isDefault) {
                    address.isDefault = false;
                }
            })
        }
        if (user.address.length === 0) address.isDefault = true
        user.address.push(address);
        await user.save();
        res.status(200).json({ message: 'Address updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.deleteAddress = async (req, res) => {
    try {
        const addressId = req.params.id;
        const user = await userModel.findById(req.user.userID);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        user.address.pull(addressId);
        await user.save();
        res.status(200).json({ message: 'Address deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.editAddress = async (req, res) => {
    try {
        const addressId = req.params.id;
        const { address } = req.body;
        const user = await userModel.findById(req.user.userID);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        if (address.isDefault === true) {
            user.address.forEach((address) => {
                if (address.isDefault) {
                    address.isDefault = false;
                }
            })
        }
        user.address.pull(addressId);
        user.address.push(address);
        await user.save();
        res.status(200).json({ message: 'Address updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.updatePassword = async (req, res) => {
    try {
        const { password, newPassword, confirmPassword } = req.body;
        const user = await userModel.findById(req.user.userID).select('+password');
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        if (newPassword !== confirmPassword) {
            return res.status(400).json({ error: 'New password and confirm password do not match' });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid password' });
        }
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        await user.save();
        res.status(200).json({ message: 'Password updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const { userName, email } = req.body;
        const user = await userModel.findById(req.user.userID);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        user.userName = userName;
        user.email = email;
        await user.save();
        res.status(200).json({ message: 'Profile updated successfully', user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        const otp = otpgenerator();
        user.verificationToken = otp;
        user.verificationExpire = Date.now() + 3600000;
        await user.save();

        await nodemailer.sendMail({
            to: email,
            subject: 'Password Reset OTP',
            text: `Your OTP for password reset is ${otp}`,
        });

        res.status(200).json({ message: 'OTP sent successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.resetPassword = async (req, res) => {
    try {
        const { password, confirmPassword, email, otp } = req.body;
        if (password !== confirmPassword) {
            return res.status(400).json({ error: 'New password and confirm password do not match' });
        }
        if (otp.length !== 6) return res.status(400).json({ error: 'Invalid OTP' });

        const user = await userModel.findOne({ email }).select('+verificationToken +verificationExpire');
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        if (user.verificationToken !== otp) {
            return res.status(400).json({ error: 'Invalid OTP' });
        }
        if (user.verificationExpire < Date.now()) {
            return res.status(400).json({ error: 'OTP has expired' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        user.password = hashedPassword;
        user.passwordValidate.lockUntil = null;
        user.passwordValidate.failedCount = 0;
        user.verificationToken = null;
        user.verificationExpire = null;
        await user.save();
        await nodemailer.sendMail({
            to: email,
            subject: 'Password Reset Successful',
            text: 'Your password has been reset successfully.',
        });
        res.status(200).json({ message: 'Password reset successful' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};