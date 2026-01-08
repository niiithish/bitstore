"use client"

import LoginForm from "@/components/login-form";

const Login = () => {
  return <div className="flex min-h-screen w-full">
    <div className="flex flex-3 justify-center"><LoginForm /></div>
    <div className="flex flex-2 bg-primary/30"></div>
  </div>;
};

export default Login;
