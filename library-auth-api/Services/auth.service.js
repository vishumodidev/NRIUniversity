const User = require("../model/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.registerUser = async (data) => {
    const userExists = await User.findOne({ email: data.email });

    if (userExists) {
        throw new Error("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = new User({
        name: data.name,
        email: data.email,
        password: hashedPassword
    });

    await user.save();

    return {
        success: true,
        message: "User registered successfully"
    };
};

exports.loginUser = async (data) => {
    const user = await User.findOne({ email: data.email });

    if (!user) {
        throw new Error("Invalid Email");
    }

    const isMatch = await bcrypt.compare(data.password, user.password);

    if (!isMatch) {
        throw new Error("Invalid Password");
    }

    const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    return {
        success: true,
        message: "Login successful",
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        }
    };
};
