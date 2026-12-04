import { useState } from "react";
import { Link } from "react-router-dom";
import {
    User,
    Mail,
    Phone,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Sparkles,
} from "lucide-react";
import AuthLayout from "./Auth/AuthLayout";
// import axios from "axios";
import { axiosInstance } from "../../Services/AdminServices";
import toast, { Toaster } from "react-hot-toast";
import { ValidEmail } from "./vaildEmail";

type SignupForm = {
    fullName: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
    agree: boolean;
};

const initialForm: SignupForm = {
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agree: false,
};

function UserSignup() {
    const [form, setForm] = useState<SignupForm>(initialForm);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<Partial<Record<keyof SignupForm, string>>>({});

    const handleChange = (field: keyof SignupForm, value: string | boolean) => {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [field]: undefined,
        }));
    };

    const validate = () => {
        const nextErrors: Partial<Record<keyof SignupForm, string>> = {};

        if (!form.fullName.trim()) {
            nextErrors.fullName = "Full name is required.";
        }

        if (!form.email.trim()) {
            nextErrors.email = "Email address is required.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            nextErrors.email = "Enter a valid email address.";
        }

        if (!form.phone.trim()) {
            nextErrors.phone = "Phone number is required.";
        } else if (!/^[0-9+\-\s()]{7,15}$/.test(form.phone)) {
            nextErrors.phone = "Enter a valid phone number.";
        }

        if (!form.password) {
            nextErrors.password = "Password is required.";
        } else if (form.password.length < 8) {
            nextErrors.password = "Use at least 8 characters.";
        }

        if (!form.confirmPassword) {
            nextErrors.confirmPassword = "Please confirm your password.";
        } else if (form.password !== form.confirmPassword) {
            nextErrors.confirmPassword = "Passwords do not match.";
        }

        if (!form.agree) {
            nextErrors.agree = "Please accept the Terms & Conditions.";
        }

        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!validate()) return;
        console.log(!ValidEmail(form.email))
        if (!ValidEmail(form.email)) {



            return toast.error("Invalid email ")
        }

        const toastId = toast.loading("Logging in...");
        try {
            setIsLoading(true);

            const userSingup = {
                "Full_anme": form.fullName,
                "MobileNumber": form.phone,
                "email": form.email,
                "passwoard": form.password,
                "Role": "User"

            }

            const response = await axiosInstance.post("/user/singup", userSingup)
            console.log(response)
            if (response.status == 200) {



                toast.success("Account Created ...", { id: toastId });


                return setTimeout(() => {
                    window.location.href = "/user/login"
                }, 2000);
            }
        }

        catch (error: any) {
            console.log(error.response.data?.message)
            if (error.status == 400) {
                return toast.error(`Account Creation failed : ${error.response.data?.message || 'server error'} `, { id: toastId });
            }
            toast.error('server error ', { id: toastId });
        }
        finally {
            setIsLoading(false);

        }
    };

    const inputClasses =
        "w-full min-w-0 bg-transparent text-sm text-white placeholder-gray-600 outline-none sm:text-base";

    const getFieldClasses = (field: keyof SignupForm) =>
        `flex items-center gap-3 h-12 rounded-xl border bg-white/[0.03] px-4 backdrop-blur-sm transition-all duration-200 focus-within:bg-white/[0.06] ${errors[field]
            ? "border-red-500/60 focus-within:border-red-400"
            : "border-white/10 focus-within:border-purple-400"
        }`;

    return (
        <AuthLayout>
            <Toaster></Toaster>
            <div className="w-full">
                {/* Heading */}
                <div className="mb-7 text-center sm:mb-8">
                    <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-400/20 bg-gradient-to-br from-purple-600/30 to-pink-600/30">
                        <Sparkles className="text-purple-300" size={22} />
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                        Create your account
                    </h1>

                    <p className="mt-2 text-xs text-gray-400 sm:text-sm">
                        Join Cinevo and start your next movie experience.
                    </p>
                </div>

                {/* Card */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:rounded-3xl sm:p-7">
                    <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
                        {/* Full name */}
                        <div>
                            <label
                                htmlFor="fullName"
                                className="mb-2 block text-xs font-medium text-gray-300 sm:text-sm"
                            >
                                Full Name
                            </label>

                            <div className={getFieldClasses("fullName")}>
                                <User className="shrink-0 text-purple-300/70" size={18} />

                                <input
                                    id="fullName"
                                    name="fullName"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="Enter your full name"
                                    value={form.fullName}
                                    onChange={(event) => handleChange("fullName", event.target.value)}
                                    className={inputClasses}
                                />
                            </div>

                            {errors.fullName && (
                                <p className="mt-1.5 text-xs text-red-400">{errors.fullName}</p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-xs font-medium text-gray-300 sm:text-sm"
                            >
                                Email Address
                            </label>

                            <div className={getFieldClasses("email")}>
                                <Mail className="shrink-0 text-purple-300/70" size={18} />

                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    inputMode="email"
                                    placeholder="Enter your email"
                                    value={form.email}
                                    onChange={(event) => handleChange("email", event.target.value)}
                                    className={inputClasses}
                                />
                            </div>

                            {errors.email && (
                                <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                            )}
                        </div>

                        {/* Phone */}
                        <div>
                            <label
                                htmlFor="phone"
                                className="mb-2 block text-xs font-medium text-gray-300 sm:text-sm"
                            >
                                Phone Number
                            </label>

                            <div className={getFieldClasses("phone")}>
                                <Phone className="shrink-0 text-purple-300/70" size={18} />

                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    autoComplete="tel"
                                    inputMode="tel"
                                    placeholder="Enter phone number"
                                    value={form.phone}
                                    onChange={(event) => handleChange("phone", event.target.value)}
                                    className={inputClasses}
                                />
                            </div>

                            {errors.phone && (
                                <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block text-xs font-medium text-gray-300 sm:text-sm"
                            >
                                Password
                            </label>

                            <div className={getFieldClasses("password")}>
                                <Lock className="shrink-0 text-purple-300/70" size={18} />

                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="new-password"
                                    placeholder="Create a password"
                                    value={form.password}
                                    onChange={(event) => handleChange("password", event.target.value)}
                                    className={inputClasses}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="shrink-0 rounded-lg p-1.5 text-gray-500 transition-colors hover:text-white"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>

                            {errors.password ? (
                                <p className="mt-1.5 text-xs text-red-400">{errors.password}</p>
                            ) : (
                                <p className="mt-1.5 text-xs text-gray-500">
                                    Use at least 8 characters.
                                </p>
                            )}
                        </div>

                        {/* Confirm password */}
                        <div>
                            <label
                                htmlFor="confirmPassword"
                                className="mb-2 block text-xs font-medium text-gray-300 sm:text-sm"
                            >
                                Confirm Password
                            </label>

                            <div className={getFieldClasses("confirmPassword")}>
                                <Lock className="shrink-0 text-purple-300/70" size={18} />

                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    autoComplete="new-password"
                                    placeholder="Confirm your password"
                                    value={form.confirmPassword}
                                    onChange={(event) =>
                                        handleChange("confirmPassword", event.target.value)
                                    }
                                    className={inputClasses}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                                    aria-label={
                                        showConfirmPassword
                                            ? "Hide confirm password"
                                            : "Show confirm password"
                                    }
                                    className="shrink-0 rounded-lg p-1.5 text-gray-500 transition-colors hover:text-white"
                                >
                                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>

                            {errors.confirmPassword && (
                                <p className="mt-1.5 text-xs text-red-400">
                                    {errors.confirmPassword}
                                </p>
                            )}
                        </div>

                        {/* Terms */}
                        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
                            <label
                                htmlFor="agree"
                                className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-gray-400 sm:text-sm"
                            >
                                <input
                                    id="agree"
                                    type="checkbox"
                                    checked={form.agree}
                                    onChange={(event) => handleChange("agree", event.target.checked)}
                                    className="mt-0.5 h-4 w-4 shrink-0 accent-purple-500"
                                />

                                <span>
                                    I agree to the{" "}
                                    <a
                                        href="#terms"
                                        className="font-medium text-purple-400 transition-colors hover:text-purple-300"
                                    >
                                        Terms &amp; Conditions
                                    </a>
                                </span>
                            </label>

                            {errors.agree && (
                                <p className="mt-1.5 pl-7 text-xs text-red-400">{errors.agree}</p>
                            )}
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="group flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-sm font-bold text-white shadow-lg shadow-purple-900/25 transition-all duration-200 hover:from-purple-500 hover:to-pink-500 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 sm:h-[52px] sm:text-base"
                        >
                            {isLoading ? (
                                <>
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                    Creating account...
                                </>
                            ) : (
                                <>
                                    Create Account
                                    <ArrowRight
                                        size={18}
                                        className="transition-transform duration-200 group-hover:translate-x-1"
                                    />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Login link */}
                    <div className="mt-6 border-t border-white/10 pt-5 text-center">
                        <p className="text-xs text-gray-400 sm:text-sm">
                            Already have an account?
                            <Link
                                to="/user/login"
                                className="ml-2 font-semibold text-purple-400 transition-colors hover:text-purple-300"
                            >
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </AuthLayout>
    );
}

export default UserSignup;