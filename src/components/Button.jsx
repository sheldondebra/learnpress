import React from 'react'

const Button = ({variant, label}) => {

  const buttonStyle = {
    primary:
      "border-secondary text-secondary px-4 py-2 border rounded-full cursor-pointer",
    secondary: "bg-secondary px-4 py-3 rounded-full cursor-pointer ",
    dark: "bg-[#1E1E1E] px-8 py-3 rounded-3xl text-white cursor-pointer",
  };


  return (
   <button className={`${buttonStyle[variant]}`}>{label}</button>
  )
}

export default Button
