"use client"

import SignUpForm from "@/components/signup-form";

const SignUp = () => {
  return <div className="flex min-h-screen w-full">
    <div className="flex flex-3 justify-center"><SignUpForm /></div>
    <div className="flex flex-2 bg-primary/30"></div>
  </div>;
};

export default SignUp;
