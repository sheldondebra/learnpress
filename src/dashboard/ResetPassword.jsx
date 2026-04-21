import { confirmPasswordReset, verifyPasswordResetCode } from 'firebase/auth'
import React, { useEffect, useState } from 'react'
import { FaEye } from 'react-icons/fa'
import { FaEyeSlash } from "react-icons/fa6";
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import Button from '../components/Button'
import { auth } from '../lib/firebase';
import { Spinner } from "flowbite-react";



const ResetPassword = () => {

  const [searchParams] = useSearchParams()
  const [password, setPassword] = useState('')
  const [confirmPassword ,setConfirmedPassword] = useState('')
  const [validCode, setValidCode] = useState(false)
  const [loading, setLoading] = useState(true)

  const [showPassword , setShowPassword] = useState(false)

  const navigate = useNavigate()
  const oobCode = searchParams.get('oobCode')

  useEffect(()=>{
    const checkCode = async () => {
      try{
        if(!oobCode) throw new Error('Invalid Link')
        await verifyPasswordResetCode(auth, oobCode)
        setValidCode(true)
      }catch(err){
      toast.error('Invalid or expaired link')
      navigate('/signin')
    } finally{
      setLoading(false)
    }
  };
  if(oobCode) checkCode()
  },[oobCode])

  const handleRest = async (e) =>{
    e.preventDefault();

    if(!password || password.length < 6){
      toast.error('Password must be at least 6 characters')
      return;
    }


    if (password !== confirmPassword ){
      toast.error('Password do not match')
      return;
    }


    try{

      await confirmPasswordReset(auth, oobCode , password);
      toast.success('Password Reset Was Succesfull');
      navigate("/signin");


    }catch(err){
      toast.error(err.message)
    }
  }

  if(loading) return (
    <div className=" container mx-auto items-center h-135 flex flex-col place-content-center ">
      <h2 className="text-3xl mb-10">Invalid Auth</h2>
      <Spinner color="failure" aria-label="Failure spinner example" size="xl" />
      <div className="flex gap-3 pt-10">
        <Link to="/signin">
          <Button label="Sign In" variant="dark" />
        </Link>
        <Link to="signup">
          <Button label="Sign Up" variant="secondary" />
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex justify-center items-center container mx-auto  ">
      <div className="border border-gray-400 rounded-2xl w-md p-4">
        <form onSubmit={handleRest}>
          <h2 className="text-2xl font-bold mb-4">Reset Password</h2>
          <p className="text-gray-400 mb-6">Enter Password</p>
          <div className="border rounded-2xl p-2 border-gray-400 flex justify-between items-center mb-4">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter new Password"
              className="w-full"
              onChange={(e)=>setPassword(e.target.value)}
            />
            {showPassword ? (
              <FaEye onClick={() => setShowPassword(!showPassword)} />
            ) : (
              <FaEyeSlash onClick={() => setShowPassword(!showPassword)} />
            )}
          </div>
          <div className="border rounded-2xl p-2 border-gray-400 flex justify-between items-center mb-4">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter new Confirm Password"
              className="w-full"
              onChange={(e)=>setConfirmedPassword(e.target.value)}
            />
            {showPassword ? (
              <FaEye onClick={() => setShowPassword(!showPassword)} />
            ) : (
              <FaEyeSlash onClick={() => setShowPassword(!showPassword)} />
            )}
          </div>
          <Button label="Reset Password" variant="dark" type="Submit" />
        </form>
      </div>

      <div>
        <img src="/assets/smallteam.jpg" alt="signup Team" className="w-200" />
      </div>
    </div>
  );
}

export default ResetPassword
