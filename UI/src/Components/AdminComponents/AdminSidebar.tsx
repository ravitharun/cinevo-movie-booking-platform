import { BarChart3, Building2, Clapperboard, ClipboardCheck, Film, LayoutDashboard, LogOut, MonitorPlay, Settings, Ticket, Users, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../Store/store';
import type { AppDispatch } from 'recharts/types/state/store';
import { Setnavigation } from '../../Store/Navigation';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { logout } from '../../Services/AuthService';
import { userInfo } from '../../Services/Tokeservices';
import { FaUser } from 'react-icons/fa';



function AdminSidebar() {
    const [, setSidebarOpen] = useState(false);
    const navigate = useNavigate()


    const count = useSelector((state: RootState) => state.counter);
    const activePage: any = count.Navigation_page
    const menuItems = [
        {
            name: "Dashboard",
            icon: LayoutDashboard,
            path_n: "",
            path: "/admin/Dashboard"
        },
        {
            name: "Theatres",
            icon: Building2,
            path_n: "",

            path: "/admin/Theatres"
        },
        {
            name: "TheatreApprovalStatus",
            path_n: "TheatreApprovalStatus",
            icon: ClipboardCheck,
            path: "/admin/TheatreApprovalStatus"
        },
        {
            name: "Screens",
            icon: MonitorPlay,
            path_n: "",
            path: "/admin/Screens"
        },
        {
            name: "Movies",
            icon: Film, path_n: "",
            path: "/admin/Movies"
        },
        {
            name: "Shows",
            icon: Clapperboard,
            path_n: "",
            path: "/admin/Shows"
        },
        {
            name: "Bookings",
            icon: Ticket,
            path_n: "",
            path: "/admin/Bookings"
        },
        {
            name: "Customers",
            icon: Users,
            path_n: "",
            path: "/admin/Customers"
        },
        {
            name: "Revenue",
            icon: BarChart3,
            path_n: "",
            path: "/admin/Revenue"
        },

    ];


    const dispatch = useDispatch<AppDispatch>();
    return (
        <>

            <aside className="h-full flex flex-col bg-[#10101d] border-r border-white/10">
                {/* <PageReoloadpath></PageReoloadpath> */}
                {/* Logo */}
                <div className="h-20 px-6 flex items-center justify-between border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center">
                            <Clapperboard size={23} />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold">
                                Cinevo<span className="text-violet-400">.</span>
                            </h1>
                            <p className="text-[9px] text-gray-500 uppercase tracking-[2px]">
                                Admin Portal
                            </p>
                        </div>
                    </div>

                    <button
                        className="lg:hidden text-gray-400"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <X size={22} />
                    </button>
                </div>

                <div className="h-screen flex">
                    <div className="flex-1 px-4 py-6 overflow-y-auto">
                        <p className="text-[10px] font-semibold uppercase tracking-[2px] text-gray-500 px-3 mb-4">
                            Main Menu
                        </p>

                        <nav className="flex flex-col space-y-1">
                            {menuItems.map((item) => {
                                const Icon = item.icon;
                                const active = activePage === item.name;

                                const displayName =
                                    item.name === "TheatreApprovalStatus"
                                        ? "Theatre Approval Status"
                                        : item.name;

                                return (
                                    <Link
                                        key={item.name}
                                        to={item.path}
                                        onClick={() => dispatch(Setnavigation(item))}
                                        className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${active
                                            ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20"
                                            : "text-gray-400 hover:bg-white/5 hover:text-white"
                                            }`}
                                    >
                                        <Icon
                                            size={19}
                                            className={`shrink-0 transition-colors ${active
                                                ? "text-white"
                                                : "text-gray-400 group-hover:text-violet-400"
                                                }`}
                                        />

                                        <span className="flex-1 text-left">
                                            {displayName}
                                        </span>

                                        {active && (
                                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                                        )}
                                    </Link>
                                );
                            })}

                            {/* Logout */}
                            <button
                                onClick={() => logout(navigate)}
                                className="group mt-4 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-400 transition-all duration-200 hover:bg-red-500/10 hover:text-red-300"
                            >
                                <LogOut size={19} className="shrink-0" />
                                <span>Logout</span>
                            </button>
                        </nav>

                        <p className="text-[10px] font-semibold uppercase tracking-[2px] text-gray-500 px-3 mt-9 mb-4">
                            Preferences
                        </p>

                        <button
                            onClick={() => {
                                navigate("/admin/Settings")
                                dispatch(Setnavigation("Settings"));

                            }}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm ${activePage === "Settings"
                                ? "bg-violet-600 text-white"
                                : "text-gray-400 hover:text-white hover:bg-white/5"
                                }`}
                        >
                            <Settings size={19} />
                            Settings
                        </button>
                    </div>
                </div>
                {/* Profile */}
                <div className="border-t border-white/10 p-4">
                    {(() => {
                        const user = JSON.parse(userInfo || "null");
                        const fullName = user?.Full_anme || "Full Name";

                        const initials = fullName
                            .split(" ")
                            .filter(Boolean)
                            .slice(0, 2)
                            .map((word: any) => word[0].toUpperCase())
                            .join("");

                        return (
                            <div className="group flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-3 transition-all duration-300 hover:border-violet-500/20">

                                {/* Avatar */}
                                <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-bold text-white shadow-lg shadow-violet-600/20">
                                    {initials || <FaUser size={17} />}

                                    <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-[#11101d] bg-emerald-400" />
                                </div>

                                {/* User Information */}
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-semibold text-white">
                                        {fullName}
                                    </p>

                                    <div className="mt-1 flex items-center gap-1.5">
                                        <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                                        <p className="truncate text-xs text-gray-400">
                                            Theatre {user?.Role || "Admin"}
                                        </p>
                                    </div>
                                </div>

                                {/* Logout */}
                                <button
                                    onClick={() => logout(navigate)}
                                    title="Logout"
                                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-gray-500 transition-all duration-200 hover:bg-red-500/10 hover:text-red-400"
                                >
                                    <LogOut size={18} />
                                </button>
                            </div>
                        );
                    })()}
                </div>
            </aside>
            {/* Navigation */}

        </>
    )
}

export default AdminSidebar