 import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';


 const userSchema = new mongoose.Schema(
    {
         name:{
            type: String,
            required: [true, "Name is required"],
            trim: true,
         },
         email:{
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/\S+@\S+\.\S+/, "Please use a valid email address"],
         },
            password:{
            type: String,
            required: [true, "Password is required"],
            minlength: [6, "Password must be at least 6 characters long"],
            select: false, // Exclude password from query results by default
            },
            role:{
                type: String,
                enum: ["owner", "member"],
                default: "owner",
            },
            company:{ type:String, trim: true, default: "" },
            avatar:{ type:String,  default: "" },       
    },

    {  timestamps: true,}
)


userSchema.pre("save", async function() {
    if (!this.isModified("password")) return;

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});


userSchema.methods.checkPassword = async  function(entered) {
    return await bcrypt.compare(entered, this.password); 
}

export const User = mongoose.model("User", userSchema);