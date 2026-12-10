
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight
} from "lucide-react";

import AuthLayout from "./Auth/AuthLayout";
import toast, { Toaster } from "react-hot-toast";
import { axiosInstance } from "../../Services/AdminServices";
import { ValidEmail } from "./vaildEmail";

function UserSignin() {

    const [showPassword, setShowPassword] = useState(false);


    const [userEmail, setuseremail] = useState("")
    const [userPassword, setuserpasswoard] = useState("")

    const HandelSinin = async () => {
        if (!userEmail || !userPassword) {
            return toast.error("fill the required feilds")
        }


        if (!ValidEmail(userEmail)) {



            return toast.error("Invalid email test")
        }



        const toastId = toast.loading("Logging in...");



        try {
            const response = await axiosInstance.get("/user/Singin", {
                params: {
                    "useremail": userEmail, "userpassword": userPassword,
                    "Role": "User"
                }
            })

            if (response?.status == 200) {

                console.log(response)
                toast.success('Login success ', { id: toastId });
                sessionStorage.setItem("toekn", response.data.token)
                localStorage.setItem("user", JSON.stringify(response.data.data))

                // setTimeout(() => {
                //     return window.location.href = "/explore/home"
                // }, 1500)

            }

        } catch (error: any) {
            console.log(error?.response)
            if (error.status == 401) {
                return toast.error(`Login failed : ${error?.response.data.messsage || 'server error'} `, { id: toastId });
            }
            toast.error('server error ', { id: toastId });
        }

    }

    return (
        <AuthLayout>
            <Toaster></Toaster>
            <div className="bg-[#181822]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-7 sm:p-10 shadow-2xl">

                <div className="mb-8">
                    <h2 className="text-3xl font-bold">
                        Welcome back!
                    </h2>

                    <p className="text-gray-400 text-sm mt-3">
                        Sign in to continue your cinematic journey.
                    </p>
                </div>

                <form onSubmit={(e) => e.preventDefault()}>

                    {/* Email */}
                    <div className="mb-6">

                        <label className="block text-sm text-gray-300 mb-2">
                            Email Address
                        </label>

                        <div className="flex items-center gap-3 px-4 h-12 bg-[#101018] border border-gray-700 rounded-xl focus-within:border-purple-500">
                            <Mail size={19} className="text-gray-500" />

                            <input
                                type="email"
                                placeholder="Enter your email"
                                onChange={(e) => setuseremail(e.target.value)}
                                required
                                className="w-full bg-transparent outline-none text-sm text-white placeholder-gray-600"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div className="mb-6">

                        <label className="block text-sm text-gray-300 mb-2">
                            Password
                        </label>

                        <div className="flex items-center gap-3 px-4 h-12 bg-[#101018] border border-gray-700 rounded-xl focus-within:border-purple-500">

                            <Lock size={19} className="text-gray-500" />

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                required
                                onChange={(e) => setuserpasswoard(e.target.value)}
                                className="w-full bg-transparent outline-none text-sm text-white placeholder-gray-600"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="text-gray-500 hover:text-white"
                            >
                                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                            </button>

                        </div>
                    </div>

                    {/* Remember */}
                    <div className="flex items-center justify-between mb-7 text-xs">

                        <label className="flex items-center gap-2 text-gray-400">
                            <input type="checkbox" className="accent-purple-500" />
                            Remember me
                        </label>

                        <Link
                            to="/user/forgot-password"
                            className="text-purple-400 hover:text-purple-300"
                        >
                            Forgot Password?
                        </Link>

                    </div>

                    {/* Login */}
                    <button
                        type="submit"
                        onClick={HandelSinin}
                        className="w-full py-3.5 flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 font-bold text-sm transition-all"
                    >
                        Sign In
                        <ArrowRight size={19} />
                    </button>

                </form>

                {/* Register Navigation */}
                <div className="text-center text-gray-400 text-sm mt-7">
                    Don't have an account?

                    <Link
                        to="/user/register"
                        className="text-purple-400 font-semibold ml-2 hover:text-purple-300"
                    >
                        Create Account
                    </Link>
                </div>

                <div className="flex justify-center items-center gap-2 text-gray-600 text-xs mt-8">
                    <Lock size={13} />
                    Your information is safe and secure
                </div>

            </div>

        </AuthLayout>
    );
}

export default UserSignin;
