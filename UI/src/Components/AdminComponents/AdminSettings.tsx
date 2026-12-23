
import { useEffect, useState } from "react";
import {
    User, Bell, Shield, Ticket, CreditCard,
    Globe, Save, RotateCcw, ChevronRight,
    Camera, Clock, Monitor,
    CheckCircle2, LogOut, Smartphone,
    Eye, EyeOff, Menu, Settings, AlertTriangle
} from "lucide-react";

import AdminSidebar from "./AdminSidebar";
import { useNavigate } from "react-router-dom";
import type { AppDispatch, RootState } from "../../Store/store";
import { useDispatch, useSelector } from "react-redux";
import { Setnavigation } from "../../Store/Navigation";
import { userInfo } from "../../Services/Tokeservices";
import { FaUser } from "react-icons/fa";
import { axiosInstance } from "../../Services/AdminServices";
import axios from "axios";

// ---------------------------------------------
// Types
// ---------------------------------------------

interface SettingsState {
    platformName: string;
    supportEmail: string;
    timezone: string;
    language: string;
    maxTickets: number;
    seatLockDuration: number;
    cancellationWindow: number;
    allowCancellation: boolean;
    allowRefunds: boolean;
    convenienceFee: number;
    currency: string;
    emailNotifications: boolean;
    bookingAlerts: boolean;
    cancellationAlerts: boolean;
    paymentAlerts: boolean;
    theatreAlerts: boolean;
    twoFactor: boolean;
    sessionTimeout: number;
    maintenanceMode: boolean;
    darkMode: boolean;
}

interface ProfileState {
    fullName: string;
    email: string;
    phone: string;
}

interface InputProps {
    label: string;
    value: string | number;
    placeholder?: string;
    type?: string;
    onChange: (value: string) => void;
}

interface SelectProps {
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
}

interface ToggleProps {
    label: string;
    description: string;
    checked: boolean;
    onChange: (value: boolean) => void;
}

// ---------------------------------------------
// Initial data
// ---------------------------------------------

const initialSettings: SettingsState = {
    platformName: "Cinevo",
    supportEmail: "support@cinevo.com",
    timezone: "Asia/Kolkata",
    language: "English",
    maxTickets: 10,
    seatLockDuration: 5,
    cancellationWindow: 2,
    allowCancellation: true,
    allowRefunds: true,
    convenienceFee: 30,
    currency: "INR (₹)",
    emailNotifications: true,
    bookingAlerts: true,
    cancellationAlerts: true,
    paymentAlerts: true,
    theatreAlerts: false,
    twoFactor: false,
    sessionTimeout: 30,
    maintenanceMode: false,
    darkMode: true,
};

const initialProfile: ProfileState = {
    fullName: "Ravi Tharuns",
    email: "admin@cinevo.com",
    phone: "+91 98765 43210",
};

// ---------------------------------------------
// Settings navigation
// ---------------------------------------------

const navigation = [
    { title: "General", id: "general", icon: Globe },
    { title: "Admin Profile", id: "profile", icon: User },
    { title: "Notifications", id: "notifications", icon: Bell },
    { title: "Booking Settings", id: "booking", icon: Ticket },
    { title: "Payments & Refunds", id: "payments", icon: CreditCard },
    { title: "Security", id: "security", icon: Shield },
];

// ---------------------------------------------
// Reusable input component
// ---------------------------------------------

function SettingInput({
    label,
    value,
    placeholder,
    type = "text",
    onChange,
}: InputProps) {
    return (
        <div className="min-w-0 space-y-2">
            <label className="text-sm font-medium text-gray-300">
                {label}
            </label>

            <input
                type={type}
                value={value}
                placeholder={placeholder}
                onChange={(e) => onChange(e.target.value)}
                className="w-full min-w-0 rounded-xl border border-white/[0.08] bg-[#11121c] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 hover:border-white/15 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10"
            />
        </div>
    );
}

// ---------------------------------------------
// Reusable select component
// ---------------------------------------------

function SettingSelect({
    label,
    value,
    options,
    onChange,
}: SelectProps) {
    return (
        <div className="min-w-0 space-y-2">
            <label className="text-sm font-medium text-gray-300">
                {label}
            </label>

            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full min-w-0 rounded-xl border border-white/[0.08] bg-[#11121c] px-4 py-3 text-sm text-white outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10"
            >
                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    );
}

// ---------------------------------------------
// Reusable toggle component
// ---------------------------------------------

function SettingToggle({
    label,
    description,
    checked,
    onChange,
}: ToggleProps) {
    return (
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] py-4 last:border-0">
            <div className="min-w-0">
                <p className="text-sm font-medium text-gray-200">
                    {label}
                </p>

                <p className="mt-1 text-xs leading-5 text-gray-500">
                    {description}
                </p>
            </div>

            <button
                type="button"
                role="switch"
                aria-checked={checked}
                onClick={() => onChange(!checked)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? "bg-violet-600" : "bg-gray-700"
                    }`}
            >
                <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${checked ? "left-6" : "left-1"
                        }`}
                />
            </button>
        </div>
    );
}

// Reusable section component


function SettingSection({
    title,
    description,
    children,
}: {
    title: string;
    description: string;
    children: React.ReactNode;
}) {
    return (
        <section className="rounded-2xl border border-white/[0.07] bg-[#191a27] p-5 sm:p-6">
            <div className="mb-6">
                <h3 className="text-base font-semibold text-white">
                    {title}
                </h3>

                <p className="mt-1 text-sm leading-5 text-gray-500">
                    {description}
                </p>
            </div>

            {children}
        </section>
    );
}

// MAIN COMPONENT

function AdminSettings() {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const count = useSelector((state: RootState) => state.counter);
    const activePage = count.Navigation_page;

    const [activeTab, setActiveTab] = useState("general");

    const [sidebarOpen, setSidebarOpen] = useState(false);

    const [settings, setSettings] =
        useState<SettingsState>(initialSettings);

    const [profile, setProfile] =
        useState<ProfileState>(initialProfile);

    const [saved, setSaved] = useState(false);

    const [passwordVisible, setPasswordVisible] =
        useState(false);

    const [passwords, setPasswords] = useState({
        current: "",
        newPassword: "",
        confirmPassword: "",
    });
    const [appSetting, setappsetting] = useState<any>([])



    useEffect(() => {
        const FetchApplicationSetting = async () => {

            try {
                const response = await axiosInstance.get("/admin/api/admin/settings", {
                    params: {
                        userid: JSON.parse(userInfo)?.Userid
                    }
                })
                // console.log(response.data.settings)
                setappsetting(response?.data?.settings)
            } catch (error: any) {
                console.log(error?.response?.data?.message + "err")
                if (error?.response?.status === 400) {
                    alert("Bad Request: Something is missing");
                } else if (error?.response?.status === 401) {
                    alert("Unauthorized: Please login again");
                } else if (error?.response?.status === 404) {
                    alert("Requested resource not found");
                } else if (error?.response?.status >= 500) {
                    alert("Internal server error");
                } else {
                    alert("Something went wrong");
                }

            }
        }
        FetchApplicationSetting()
    }, [])
    console.log(appSetting)

    const currentTab = navigation.find(
        (item) => item.id === activeTab
    );

    const ActiveIcon = currentTab?.icon ?? Settings;

    // -----------------------------------------
    // Update settings
    // -----------------------------------------

    const updateSetting = <K extends keyof SettingsState>(
        key: K,
        value: SettingsState[K]
    ) => {
        setSettings((prev) => ({
            ...prev,
            [key]: value,
        }));

        setSaved(false);
    };

    const updateProfile = (
        key: keyof ProfileState,
        value: string
    ) => {
        setProfile((prev) => ({
            ...prev,
            [key]: value,
        }));

        setSaved(false);
    };

    // -----------------------------------------
    // Save settings
    // -----------------------------------------

    const handleSave = () => {
        console.log("Cinevo Settings:", settings);
        console.log("Admin Profile:", profile);

        setSaved(true);
    };

    // -----------------------------------------
    // Reset settings
    // -----------------------------------------

    const handleReset = () => {
        setSettings(initialSettings);
        setProfile(initialProfile);

        setPasswords({
            current: "",
            newPassword: "",
            confirmPassword: "",
        });

        setSaved(false);
    };

    // -----------------------------------------
    // Dashboard navigation
    // -----------------------------------------

    const goToDashboard = () => {
        navigate("/admin/Dashboard");
        dispatch(Setnavigation("Dashboard"));
    };

    // -----------------------------------------
    // Render general settings
    // -----------------------------------------

    const renderGeneral = () => (
        <div className="space-y-5">

            <SettingSection
                title="Platform Information"
                description="Manage your movie booking platform details."
            >
                <div className="grid gap-5 sm:grid-cols-2">

                    <SettingInput
                        label="Platform Name"
                        value={appSetting?.platformName}
                        onChange={(v) => updateSetting("platformName", v)}
                    />

                    <SettingInput
                        label="Support Email"
                        value={appSetting?.supportEmail}
                        onChange={(v) => updateSetting("supportEmail", v)}
                    />

                    <SettingSelect
                        label="Default Language"
                        value={appSetting?.language}
                        options={[
                            "English",
                            "Hindi",
                            "Kannada",
                            "Tamil",
                            "Telugu",
                        ]}
                        onChange={(v) => updateSetting("language", v)}
                    />

                    <SettingSelect
                        label="Timezone"
                        value={appSetting?.timezone}
                        options={[
                            "Asia/Kolkata",
                            "Asia/Dubai",
                            "Europe/London",
                            "America/New_York",
                        ]}
                        onChange={(v) => updateSetting("timezone", v)}
                    />

                </div>
            </SettingSection>

            <SettingSection
                title="Appearance"
                description="Customize your admin dashboard experience."
            >
                <SettingToggle
                    label="Dark Mode"
                    description="Use dark appearance across the admin dashboard."
                    checked={appSetting?.darkMode}
                    onChange={(v) => updateSetting("darkMode", v)}
                />
            </SettingSection>

            <SettingSection
                title="Platform Availability"
                description="Control public platform availability."
            >
                <SettingToggle
                    label="Maintenance Mode"
                    description="Temporarily restrict customer access to the platform."
                    checked={appSetting?.maintenanceMode}
                    onChange={(v) => updateSetting("maintenanceMode", v)}
                />

                {appSetting?.maintenanceMode && (
                    <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-4">
                        <AlertTriangle className="mt-0.5 shrink-0 text-amber-400" size={19} />
                        <p className="text-xs leading-5 text-amber-300">
                            Maintenance mode is enabled. Connect this setting
                            to your backend before it can affect customer access.
                        </p>
                    </div>
                )}
            </SettingSection>

        </div>
    );

    // -----------------------------------------
    // Render profile settings
    // -----------------------------------------

    const renderProfile = () => (
        <div className="space-y-5">

            <SettingSection
                title="Profile Information"
                description="Manage your administrator account information."
            >

                <div className="mb-7 flex flex-wrap items-center gap-4">

                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-700 text-2xl font-bold text-white shadow-lg shadow-violet-900/20">
                        {profile.fullName
                            .split(" ")
                            .map((word) => word[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                    </div>

                    <div>
                        <h4 className="font-semibold text-white">
                            {JSON.parse(userInfo)?.Full_anme}
                        </h4>

                        <p className="mt-1 text-sm text-gray-500">

                        </p>

                        <button
                            type="button"
                            className="mt-2 flex items-center gap-2 text-xs font-medium text-violet-400 hover:text-violet-300"
                        >
                            <Camera size={14} />
                            Change Photo
                        </button>
                    </div>

                </div>

                <div className="grid gap-5 sm:grid-cols-2">

                    <SettingInput
                        label="Full Name"
                        value={JSON.parse(userInfo)?.Full_anme || "FullName"}
                        onChange={(v) => updateProfile("fullName", v)}
                    />

                    <SettingInput
                        label="Email Address"
                        value={JSON.parse(userInfo)?.email || "email"}
                        onChange={(v) => updateProfile("email", v)}
                    />

                    <SettingInput
                        label="Phone Number"
                        value={JSON.parse(userInfo)?.MobileNumber || "MobileNumber"}
                        onChange={(v) => updateProfile("phone", v)}
                    />

                    <SettingInput
                        label="Administrator Role"
                        value={JSON.parse(userInfo)?.Role}
                        onChange={() => { }}
                    />

                </div>
            </SettingSection>

            <SettingSection
                title="Change Password"
                description="Update your administrator account password."
            >

                <div className="space-y-5">

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">
                            Current Password
                        </label>

                        <div className="relative">
                            <input
                                type={passwordVisible ? "text" : "password"}
                                value={JSON.parse(userInfo)?.passowrd}
                                onChange={(e) => {
                                    setPasswords((prev) => ({
                                        ...prev,
                                        current: e.target.value,
                                    }));
                                    setSaved(false);
                                }}
                                placeholder="Enter current password"
                                className="w-full rounded-xl border border-white/[0.08] bg-[#11121c] px-4 py-3 pr-12 text-sm text-white outline-none focus:border-violet-500"
                            />

                            <button
                                type="button"
                                onClick={() => setPasswordVisible(!passwordVisible)}
                                className="absolute right-4 top-3.5 text-gray-500 hover:text-white"
                            >
                                {passwordVisible
                                    ? <EyeOff size={17} />
                                    : <Eye size={17} />}
                            </button>
                        </div>
                    </div>

                    <SettingInput
                        label="New Password"
                        type="password"
                        value={passwords.newPassword}
                        onChange={(v) => {
                            setPasswords((prev) => ({
                                ...prev,
                                newPassword: v,
                            }));
                            setSaved(false);
                        }}
                        placeholder="Enter new password"
                    />

                    <SettingInput
                        label="Confirm Password"
                        type="password"
                        value={passwords.confirmPassword}
                        onChange={(v) => {
                            setPasswords((prev) => ({
                                ...prev,
                                confirmPassword: v,
                            }));
                            setSaved(false);
                        }}
                        placeholder="Confirm new password"
                    />

                </div>
            </SettingSection>

        </div>
    );

    // -----------------------------------------
    // Render notifications
    // -----------------------------------------

    const renderNotifications = () => (
        <SettingSection
            title="Notification Preferences"
            description="Choose which events should trigger administrator notifications."
        >

            <SettingToggle
                label="Email Notifications"
                description="Receive important platform updates through email."
                checked={appSetting?.email_Notififaction}
                onChange={(v) => updateSetting("emailNotifications", v)}
            />

            <SettingToggle
                label="New Booking Alerts"
                description="Get notified whenever a customer books movie tickets."
                checked={appSetting?.new_bokking_alerts}
                onChange={(v) => updateSetting("bookingAlerts", v)}
            />

            <SettingToggle
                label="Cancellation Alerts"
                description="Receive customer booking cancellation notifications."
                checked={appSetting?.cancellation_alerts}
                onChange={(v) => updateSetting("cancellationAlerts", v)}
            />

            <SettingToggle
                label="Payment Alerts"
                description="Get notifications about successful and failed payments."
                checked={appSetting?.payment_alerts}
                onChange={(v) => updateSetting("paymentAlerts", v)}
            />

            <SettingToggle
                label="Theatre Registration Alerts"
                description="Get notified about new theatre registration requests."
                checked={appSetting?.theater_regstrion_alerts}
                onChange={(v) => updateSetting("theatreAlerts", v)}
            />

        </SettingSection>
    );

    // -----------------------------------------
    // Render booking settings
    // -----------------------------------------

    const renderBooking = () => (
        <div className="space-y-5">

            <SettingSection
                title="Booking Rules"
                description="Configure customer movie ticket booking limits."
            >

                <div className="grid gap-5 sm:grid-cols-2">

                    <SettingInput
                        label="Maximum Tickets Per Booking"
                        type="number"
                        value={appSetting?.max_tickets_per_booking}
                        onChange={(v) => updateSetting("maxTickets", Number(v))}
                    />

                    <SettingInput
                        label="Seat Lock Duration (Minutes)"
                        type="number"
                        value={appSetting?.seat_lock_duration_min}
                        onChange={(v) => updateSetting("seatLockDuration", Number(v))}
                    />

                    <SettingInput
                        label="Cancellation Window (Hours)"
                        type="number"
                        value={appSetting?.cancellation_window_hour}
                        onChange={(v) => updateSetting("cancellationWindow", Number(v))}
                    />

                </div>

            </SettingSection>

            <SettingSection
                title="Booking Permissions"
                description="Control customer booking actions."
            >

                <SettingToggle
                    label="Allow Booking Cancellation"
                    description="Allow customers to cancel eligible bookings."
                    checked={appSetting?.allow_booking_cancellation}
                    onChange={(v) => updateSetting("allowCancellation", v)}
                />

            </SettingSection>

            <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-r from-violet-600/[0.12] to-indigo-600/[0.05] p-5">

                <div className="flex items-start gap-4">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                        <Clock size={22} />
                    </div>

                    <div className="min-w-0 flex-1">

                        <h3 className="font-semibold text-white">
                            Smart Seat Lock
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-gray-400">
                            Seats are temporarily reserved while customers
                            complete their payment. Expired locks should
                            automatically release seats.
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-3">
                            <span className="rounded-lg border border-violet-500/20 bg-violet-500/10 px-3 py-2 text-sm text-violet-300">
                                {appSetting?.seatLockDuration} Minutes
                            </span>

                            <span className="text-xs text-gray-500">
                                Current seat lock duration
                            </span>
                        </div>

                    </div>

                </div>
            </div>

        </div>
    );

    // -----------------------------------------
    // Render payment settings
    // -----------------------------------------

    const renderPayments = () => (
        <div className="space-y-5">

            <SettingSection
                title="Payment Configuration"
                description="Manage platform payment preferences."
            >

                <div className="grid gap-5 sm:grid-cols-2">

                    <SettingSelect
                        label="Default Currency"
                        value={appSetting?.currency}
                        options={[
                            "INR (₹)",
                            "USD ($)",
                            "EUR (€)",
                        ]}
                        onChange={(v) => updateSetting("currency", v)}
                    />

                    <SettingInput
                        label="Convenience Fee (₹)"
                        type="number"
                        value={appSetting?.convenience_fee}
                        onChange={(v) => updateSetting("convenienceFee", Number(v))}
                    />

                </div>

                <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/[0.06] bg-[#11121c] p-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-xl font-semibold text-violet-400">
                        {appSetting?.default_currency.split(" ")[0]}
                    </div>
                    <div>
                        <p className="text-sm font-medium text-white">
                            {appSetting?.default_currency}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                            Platform transaction currency
                        </p>
                    </div>

                </div>

            </SettingSection>

            <SettingSection
                title="Refund & Cancellation"
                description="Manage refund-related customer permissions."
            >

                <SettingToggle
                    label="Allow Refunds"
                    description="Enable refunds for eligible cancelled bookings."
                    checked={appSetting?.allowRefunds}
                    onChange={(v) => updateSetting("allowRefunds", v)}
                />

            </SettingSection>

        </div>
    );

    // -----------------------------------------
    // Render security settings
    // -----------------------------------------

    const renderSecurity = () => (
        <div className="space-y-5">

            <SettingSection
                title="Account Security"
                description="Protect your administrator account."
            >

                <SettingToggle
                    label="Two-Factor Authentication"
                    description="Require additional verification during login."
                    checked={appSetting?.twoFactor}
                    onChange={(v) => updateSetting("twoFactor", v)}
                />

                <div className="mt-5">

                    <SettingSelect
                        label="Automatic Session Timeout"
                        value={String(appSetting?.sessionTimeout)}
                        options={[
                            "15",
                            "30",
                            "60",
                            "120",
                        ]}
                        onChange={(v) => updateSetting("sessionTimeout", Number(v))}
                    />

                    <p className="mt-2 text-xs text-gray-500">
                        Minutes of inactivity before automatic logout.
                    </p>

                </div>

            </SettingSection>

            <SettingSection
                title="Login Activity"
                description="Monitor administrator device access."
            >

                <div className="flex items-center justify-between gap-3 py-3">

                    <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                            <Monitor size={20} />
                        </div>

                        <div>
                            <p className="text-sm font-medium text-white">
                                Current Desktop
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                                Current browser session
                            </p>
                        </div>

                    </div>

                    <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                        Active
                    </span>

                </div>

                <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] py-3">

                    <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-gray-400">
                            <Smartphone size={20} />
                        </div>

                        <div>
                            <p className="text-sm font-medium text-white">
                                Mobile Device
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                                No session information available
                            </p>
                        </div>

                    </div>

                    <span className="text-xs text-gray-500">
                        Unknown
                    </span>

                </div>

            </SettingSection>

            <SettingSection
                title="Danger Zone"
                description="Manage administrator account access."
            >

                <button
                    type="button"
                    onClick={() => {
                        alert("Connect this action to your authentication API.");
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-red-500/20 bg-red-500/[0.04] p-4 text-left transition hover:bg-red-500/[0.09]"
                >

                    <div className="flex items-center gap-3">

                        <LogOut className="shrink-0 text-red-400" size={20} />

                        <div>
                            <p className="text-sm font-medium text-red-400">
                                Logout from all devices
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                                End all active administrator sessions.
                            </p>
                        </div>

                    </div>

                    <ChevronRight className="text-red-400" size={18} />

                </button>

            </SettingSection>

        </div>
    );

    // -----------------------------------------
    // Main content switch
    // -----------------------------------------

    const renderContent = () => {
        switch (activeTab) {
            case "general":
                return renderGeneral();

            case "profile":
                return renderProfile();

            case "notifications":
                return renderNotifications();

            case "booking":
                return renderBooking();

            case "payments":
                return renderPayments();

            case "security":
                return renderSecurity();

            default:
                return renderGeneral();
        }
    };

    // =========================================
    // MAIN UI
    // =========================================

    return (
        <div className="min-h-screen bg-[#10111a] text-white">

            {/* Desktop Sidebar */}

            <div className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
                <AdminSidebar />
            </div>

            {/* Main Area */}

            <div className="min-w-0 lg:ml-64">

                {/* Topbar */}

                <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-white/[0.07] bg-[#10111a]/95 px-4 backdrop-blur-xl sm:px-8">

                    <div className="flex items-center gap-4">

                        <button
                            type="button"
                            onClick={() => setSidebarOpen(true)}
                            className="text-gray-400 transition hover:text-white lg:hidden"
                        >
                            <Menu size={23} />
                        </button>

                        <div>
                            <h2 className="text-lg font-semibold">
                                {activePage || "Settings"}
                            </h2>

                            <p className="hidden text-xs text-gray-500 sm:block">
                                Cinevo Admin / {activePage || "Settings"}
                            </p>
                        </div>

                    </div>

                    <div className="flex items-center gap-3">

                        <div className="hidden text-right sm:block">
                            <p className="text-sm font-medium text-white">
                                {JSON.parse(userInfo)?.Full_anme || "Full Name"}
                            </p>

                            <p className="text-xs text-gray-500">
                                {JSON.parse(userInfo)?.Role || "Role"}

                            </p>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-500/20 bg-violet-500/15 font-semibold text-violet-300">
                            {JSON.parse(userInfo)?.Full_anme.split(" ")[0]?.charAt(0) + JSON.parse(userInfo)?.Full_anme.split(" ")[1]?.charAt(0) || <FaUser />}
                        </div>

                    </div>

                </header>

                {/* Mobile Sidebar */}

                {sidebarOpen && (
                    <div className="fixed inset-0 z-50 lg:hidden">

                        <div
                            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                            onClick={() => setSidebarOpen(false)}
                        />

                        <div className="absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-[#10111a] shadow-2xl">

                            <AdminSidebar />

                        </div>

                    </div>
                )}

                {/* Settings Content */}

                <main className="mx-auto min-h-screen w-full max-w-[1500px] px-4 py-7 sm:px-6 lg:px-8">

                    {/* Page Heading */}

                    <div className="mb-8">

                        <div className="mb-4 flex items-center gap-2 text-xs text-gray-500">

                            <button
                                type="button"
                                onClick={goToDashboard}
                                className="transition hover:text-violet-400"
                            >
                                Dashboard
                            </button>

                            <ChevronRight size={13} />

                            <span className="text-violet-400">
                                Settings
                            </span>

                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4">

                            <div>
                                <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                                    Settings
                                </h1>

                                <p className="mt-2 text-sm text-gray-500">
                                    Manage your platform preferences and configurations.
                                </p>
                            </div>

                            <div className="flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/[0.06] px-3 py-2 text-xs font-medium text-green-400">

                                <span className="h-2 w-2 rounded-full bg-green-400" />

                                System Operational

                            </div>

                        </div>

                    </div>

                    {/* Settings Layout */}

                    <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[245px_minmax(0,1fr)]">

                        {/* Settings Navigation */}

                        <aside className="min-w-0 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#191a27] p-3">

                            <p className="px-3 py-3 text-[10px] font-semibold uppercase tracking-[2px] text-gray-500">
                                Preferences
                            </p>

                            <nav className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">

                                {navigation.map((item) => {

                                    const Icon = item.icon;
                                    const active = activeTab === item.id;

                                    return (
                                        <button
                                            type="button"
                                            key={item.id}
                                            onClick={() => setActiveTab(item.id)}
                                            className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition lg:w-full ${active
                                                ? "bg-violet-600/15 font-medium text-violet-300"
                                                : "text-gray-400 hover:bg-white/[0.04] hover:text-white"
                                                }`}
                                        >

                                            <Icon size={18} />

                                            <span>
                                                {item.title}
                                            </span>

                                            {active && (
                                                <ChevronRight
                                                    size={15}
                                                    className="ml-auto hidden lg:block"
                                                />
                                            )}

                                        </button>
                                    );
                                })}

                            </nav>

                            {/* Help Card */}

                            <div className="mt-5 hidden rounded-xl border border-violet-500/15 bg-violet-500/[0.05] p-4 lg:block">

                                <div className="mb-2 flex items-center gap-2 text-violet-300">
                                    <Shield size={17} />

                                    <span className="text-xs font-semibold">
                                        Need Help?
                                    </span>
                                </div>

                                <p className="text-xs leading-5 text-gray-500">
                                    Contact support if you need assistance with your platform appSetting?.
                                </p>

                                <button
                                    type="button"
                                    className="mt-3 text-xs font-medium text-violet-400 hover:text-violet-300"
                                >
                                    Contact Support →
                                </button>

                            </div>

                        </aside>

                        {/* Settings Main Panel */}

                        <div className="min-w-0 space-y-6">

                            {/* Active Tab Header */}

                            <div className="flex items-center gap-3 border-b border-white/[0.07] pb-5">

                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-600/15 text-violet-400">
                                    <ActiveIcon size={21} />
                                </div>

                                <div className="min-w-0">

                                    <h2 className="font-semibold text-white">
                                        {currentTab?.title}
                                    </h2>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Configure your {currentTab?.title.toLowerCase()} preferences.
                                    </p>

                                </div>

                            </div>

                            {/* Dynamic Settings Content */}

                            {renderContent()}

                            {/* Save / Reset Actions */}

                            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-[#191a27] p-4">

                                <div className="text-xs text-gray-500">

                                    {saved ? (
                                        <span className="flex items-center gap-2 text-green-400">
                                            <CheckCircle2 size={15} />
                                            Changes saved locally.
                                        </span>
                                    ) : (
                                        "Remember to save your changes."
                                    )}

                                </div>

                                <div className="flex w-full gap-2 sm:w-auto">

                                    <button
                                        type="button"
                                        onClick={handleReset}
                                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:bg-white/[0.05] sm:flex-none"
                                    >
                                        <RotateCcw size={15} />
                                        Reset
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleSave}
                                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-violet-900/20 transition hover:bg-violet-500 sm:flex-none"
                                    >
                                        <Save size={16} />
                                        Save Changes
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Footer */}

                    <footer className="mt-10 border-t border-white/[0.06] py-6 text-center text-xs text-gray-600">
                        © {new Date().getFullYear()} Cinevo. All rights reserved.
                    </footer>

                </main>

            </div>

        </div>
    );
}

export default AdminSettings;
