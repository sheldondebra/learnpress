import React, { useState } from "react";
import { MdOutlineEmail } from "react-icons/md";
import { toast } from "react-toastify";
import Button from "../components/Button";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../lib/firebase";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";


const ForgetPassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate()

  const actionCodeSettings = {
    url: "http://localhost:5173/reset-password",
    handleCodeInApp:true
  };

  const handleReset = async (e) => {
    e.preventDefault();
    if(!email){
      toast.error('Enter your Email')
      return
    }
    try{
      await sendPasswordResetEmail(auth, email , actionCodeSettings);
      toast.success('Password Reset Email Sent');
      toast.success('Check your email')
      setEmail('')
      setTimeout(()=>{
        navigate('/signin')
      },2000)



    }catch(err){
      console.log(err.message)
      toast.error(err.message)
    }
  };

  return (
    <div className="container mx-auto flex items-center justify-between">
      <div className="border border-gray-300 rounded-2xl p-5 mx-w-md w-xl">
        <h4 className="text-4xl font-bold mb-2">Forget Password</h4>
        <p className="text-gray-400">Enter your email to reset Password</p>
        <form onSubmit={handleReset} className="mt-6">
          <div className="w-full border border-gray-400 p-3 rounded-2xl flex items-center gap-4 mb-5">
            <MdOutlineEmail className="size-6 text-gray-500" />
            <input
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your Email"
              className="w-full"
            />
          </div>

          <Button label="Reset Password" variant="dark" />

          <div className="py-4  flex gap-3 items-center ">
            <FaArrowLeft/>
            <Link to="/signin">Sign In</Link>
          </div>
        </form>
      </div>
      <div>
        <img src="/assets/smallteam.jpg" alt="signup Team" className="w-200" />
      </div>
    </div>
  );
};

export default ForgetPassword;
