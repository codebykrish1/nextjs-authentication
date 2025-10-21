// import { verify } from "crypto";
// import mongoose from "mongoose";
// import { unique } from "next/dist/build/utils";
// const userSchema=new mongoose.Schema({
//     username:{
//         type:"string",
//         required:[true,"please provide a username"],
//         unique:true,
//     },
//     email:{
//         type:String,
//         required:[true,"please provide a email "],
//         unique:true

//     },
//     password:{
//         type:String,
//         required:[true,"please provide a password"],
//     },
//     isVerifed:{
//         type:Boolean, 
//         default:false,
//     },
//     isAdmin:{
//         type:Boolean,
//         default:false,
//     },
//     forgotPasswordToken:String,
//     forgotPasswordExpiry:Date,
//     verifyToken:string,
//     verifyTokenExpiry:Date,
// })

// const User=mongoose.models.users || mongoose.model(
//    " users",userSchema)

// export default User;

import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String, // ✅ should be String (capital S), not "string"
    required: [true, "Please provide a username"],
    unique: true,
  },
  email: {
    type: String,
    required: [true, "Please provide an email"],
    unique: true,
  },
  password: {
    type: String,
    required: [true, "Please provide a password"],
  },
  isVerified: { // ✅ fixed spelling (was isVerifed)
    type: Boolean,
    default: false,
  },
  isAdmin: {
    type: Boolean,
    default: false,
  },
  forgotPasswordToken: String,
  forgotPasswordExpiry: Date,
  verifyToken: String, // ✅ was `string` (invalid in JS)
  verifyTokenExpiry: Date,
});

// ✅ Model name should not have spaces, and should be singular (MongoDB will pluralize it automatically)
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
