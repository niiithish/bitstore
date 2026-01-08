import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { redirect } from "next/navigation";
import Image from "next/image";

const SignUpForm = () => {
    return (
        <div className="justify-center items-center h-full w-full flex">
            <div className="flex flex-col gap-8 w-full max-w-xs">
                {/* Header */}
                <div className="text-center">
                    <h1 className="text-2xl font-bold">Welcome Back</h1>
                    <p className="text-sm mt-2">Sign Up For Free</p>
                </div>

                {/* Form */}
                <form className="flex flex-col gap-4">
                    {/* Email Field */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="Email" />
                    </div>

                    {/* Password Field */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" placeholder="Password" />
                    </div>

                    {/* Terms Checkbox */}
                    <div className="flex items-center gap-2">
                        <Checkbox />
                        <Label htmlFor="terms" className="text-xs">
                            I agree to all Term, Privacy Policy and fees
                        </Label>
                    </div>

                    {/* Get Started Button */}
                    <Button type="submit" variant="default">
                        Get Started
                    </Button>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-4">
                    <Separator className="flex-1" />
                    <span className="text-xs">OR</span>
                    <Separator className="flex-1" />
                </div>

                {/* Social Login Buttons */}
                <div className="flex flex-col gap-3">
                    <Button type="button" variant="outline" className="flex items-center gap-2">
                        <Image src="https://img.icons8.com/?size=100&id=118497&format=png&color=000000" alt="Login" width={16} height={16} className="object-cover" />
                        Sign in with Google
                    </Button>

                    <Button type="button" variant="outline" className="flex items-center gap-2">
                        <Image src="https://img.icons8.com/?size=100&id=17949&format=png&color=000000" alt="Login" width={16} height={16} className="object-cover" />
                        Sign in with Facebook
                    </Button>
                </div>

                {/* Login Link */}
                <p className="text-center text-xs">
                    Already have an account?{" "}
                    <Button onClick={() => redirect("/login")} variant="link">
                        Login
                    </Button>
                </p>
            </div>
        </div>
    );
};

export default SignUpForm;
