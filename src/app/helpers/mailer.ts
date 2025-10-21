import nodemailer from 'nodemailer';
import User from "@/models/userModel";
import bcryptjs from 'bcryptjs';


export const sendEmail=async({email,emailType,userId}:any)=>{
    try {
        const hashedToken=await bcryptjs.hash(userId.toString(),10)
        if(emailType==="VERIFY"){
        await User.findByIdAndUpdate(userId,
            {verifyToken:hashedToken,
            verifyTokenExpiry:Date.now()+3600000})
        }
        else if(emailType==="RESET"){
            await User.findByIdAndUpdate(userId,{forgotPasswordToken:hashedToken,
                forgotPasswordTokenExpiry:Date.now()+3600000 
            })
        }
        var transport = nodemailer.createTransport({
        host: "sandbox.smtp.mailtrap.io",
        port: 2525,
        auth: {
        user: "a751c063d9bcb1",
        pass: "17a82054bc4421"
      }
    });
        const mailOptions={
            from:'krish@gmail.com',
            to:email,
            subject:emailType==="VERIFY"? "VERIFY your email":"Reset your Password",
            html:`<P>Click <a href="${process.env.domain}/verifyemail?token=${hashedToken}">here</a>
            to ${emailType==="VERIFY" ?"verify your email":"reset your password"}</p>`
        }
        const mailresponse=await transport.sendMail(mailOptions);
        return mailresponse;
        

        
      } catch (error:any) {
        throw new Error(error.message);
        
    }
}





