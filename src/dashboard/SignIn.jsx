import React, { useState } from "react";
import Button from "../components/Button";
import { Link, useNavigate } from "react-router-dom";
import { IoEyeOutline, IoEyeOff } from "react-icons/io5";
import { useForm } from "react-hook-form";
import { auth, db } from "../lib/firebase";
import { collection, query, where,getDocs} from "firebase/firestore";
import { browserLocalPersistence, browserSessionPersistence, setPersistence, signInWithEmailAndPassword } from "firebase/auth";
import { toast } from "react-toastify";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [remeberMe , setRememberMe] = useState(true)
 
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const onSubmit = async (data) => {
    console.log(data);
    try {
      const q = query(
        collection(db,'users'),
        where('username', '==',data.username)
      );

      const querySnapshot = await getDocs(q);

      if(querySnapshot.empty){
        throw new Error('Username not found')
      }

      const userData = querySnapshot.docs[0].data();
      const email = userData.email;

      const persistenceType = remeberMe
      ? browserLocalPersistence
      : browserSessionPersistence;

      await setPersistence(auth, persistenceType)

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        data.password
      )
    
      toast('Login Suceessfully')
      navigate('/dashboard')

      console.log("Logged in:", userCredential.user);
    } catch (error) {
      console.log("Error:", error.message);
      toast("Error: "+ error.message)
    }
  };

  return (
    <div className="container mx-auto flex w-full justify-between py-22">
      <div className="border p-5 rounded-2xl border-gray-300 w-full max-w-md">
        <h2>Welcome</h2>
        <h4 className="text-4xl font-bold my-5">Sign In</h4>
        <p className="mb-4">Enter your details to signup now</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* EMAIL */}

          {/* USERNAME */}
          <div>
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              name="username"
              {...register("username", { required: "Username is Required" })}
              className="border rounded-md border-gray-300 px-4 py-2 w-full"
            />
            {errors.username && (
              <p className="text-red-700 text-sm">{errors.username.message}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <label>Password</label>
            <div className="border rounded-md border-gray-300 px-4 py-2 flex items-center">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your Password"
                name="password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters",
                  },
                  maxLength: { value: 20, message: "Maximum 20 characters" },
                })}
                className="w-full outline-none"
              />
              {errors.password && (
                <p className="text-red-700 text-sm">
                  {errors.password.message}
                </p>
              )}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-500"
              >
                {showPassword ? <IoEyeOff /> : <IoEyeOutline />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <input type="checkbox" className=" mr-4" checked={remeberMe} onChange={(e)=>setRememberMe(e.target.checked)} />
              <label>Remeber me</label>
            </div>
            <Link to="/forgetPassword" className="hover:text-red-400">Forgot Password</Link>
          </div>

          <input
            type="submit"
            className="w-full bg-primary py-2 rounded-full text-white cursor-pointer"
            value="Sign In"
         />
        </form>

        <p className="mt-3">
          Don't have an Account?{" "}
          <Link to="/signup" className="font-bold hover:text-red-300">
            Register
          </Link>
        </p>
      </div>

      {/* IMAGE */}
      <div>
        <img src="/assets/smallteam.jpg" alt="signup Team" className="w-200" />
      </div>
    </div>
  );
};

export default SignIn
