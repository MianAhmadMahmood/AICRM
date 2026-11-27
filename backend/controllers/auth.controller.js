
import { User } from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { generateToken } from "../utils/genrateToken.js";




const toClientUser = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    company: user.company,
    avatar: user.avatar,
    createdAt: user.createdAt,
})

// Register a new user
export const register = asyncHandler(async (req, res) => {
const { name, email, password, company,  } = req.body;

// Validate required fields
if (!name || !email || !password) {
    throw new ApiError(400, "Please provide name, email, and password");
}
// Check if user already exists
 const exists = await User.findOne({ email: email.toLowerCase() });
 if (exists) {
    throw new ApiError(409, "User already exists with this email");
 }
  const user = await User.create({ name, email, password, company });

  res.status(201).json({
    success: true,
    user: toClientUser(user),
    token: generateToken(user._id),
  });
});

// login user
export const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
 if (!email || !password) {
    throw new ApiError(400, "Please provide email and password");
 }
 // Find user by email and include password for verification
  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  if (!user || !(await user.checkPassword(password))) {
    throw new ApiError(401, "Invalid email or password");
  }
  // Generate token and send response
 res.status(200).json({
    success: true,
    token: generateToken(user._id),
    user: toClientUser(user),
  });
});
// Get current user
export const getMe = asyncHandler(async (req, res) => {
    res.json({ success: true, user: toClientUser(req.user) });
})

// update profile
 export const updateProfile = asyncHandler(async (req, res) => {
      const {name, avatar, company,password} = req.body;
      const user = req.user;
      // Update fields
 if(name !==undefined)user.name=name;
 if(avatar !==undefined)user.avatar=avatar;
 if(company !==undefined)user.company=company;
 if(password !==undefined)user.password=password;
 
 await user.save();
 // Send response
 res.status(200).json({
    success: true,
    user: toClientUser(user),
  });
 });