import React, { useState, useEffect } from "react";
import Button from "../components/Button";
import { Link } from "react-router-dom";
import { IoEyeOutline, IoEyeOff } from "react-icons/io5";
import { useForm } from "react-hook-form";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/Context";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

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
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password,
      );
      const user = userCredential.user;
      await setDoc(doc(db, "users", user.uid), {
        username: data.username,
        email: data.email,
        createdAt: new Date(),
      });

      console.log("User Created:", userCredential.user);
      toast.success("Account Created Successfully");
    } catch (error) {
      console.log("Error:", error.message);
      toast.error("Error: " + error.message);
    }
  };

  return (
    <div className="container mx-auto md:flex w-full justify-between py-22">
      <div className="border p-5 rounded-2xl border-gray-300 w-full max-w-md">
        <h2>Welcome</h2>
        <h4 className="text-4xl font-bold my-5">Sign up</h4>
        <p className="mb-4">Enter your details to signup now</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* EMAIL */}
          <div>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              name="email"
              {...register("email", { required: "Email is required" })}
              className="border rounded-md border-gray-300 px-4 py-2 w-full"
            />
            {errors.email && (
              <p className="text-red-700 text-sm">{errors.email.message}</p>
            )}
          </div>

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
                    mesage: "Minimum 6 characters",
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

          {/* CONFIRM PASSWORD */}
          <div>
            <label>Confirm Password</label>
            <div className="border rounded-md border-gray-300 px-4 py-2 flex items-center">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                name="confirmPassword"
                className="w-full outline-none"
                {...register("confirmPassword", {
                  required: "Password is Required",
                  validate: (value) =>
                    value === password || "Password do not match",
                })}
              />
              {errors.confirmPassword && (
                <p className="text-red-700 text-sm">
                  {errors.confirmPassword.message}
                </p>
              )}
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="text-gray-500"
              >
                {showConfirmPassword ? <IoEyeOff /> : <IoEyeOutline />}
              </button>
            </div>
          </div>

          <input
            type="submit"
            className="w-full bg-primary py-2 rounded-full text-white"
          />
        </form>

        <p className="mt-3">
          Already have an Account?{" "}
          <Link to="/signin" className="font-bold hover:text-red-300">
            Login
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

export default SignUp;
