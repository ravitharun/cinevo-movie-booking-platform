
import { useState } from "react";
import {
    User, Mail, Phone, CalendarDays, MapPin,
    Ticket, Heart, CreditCard, ShieldCheck,
    Settings, LogOut, Pencil, Camera, Star,
    Clock, ChevronRight, Film,
    Bell, Lock, CircleUserRound, X, Check,
    Armchair
} from "lucide-react";

import UserRoleNavbar from "../../Components/UserComponents/UserRoleNavbar";
import { logout } from "../../Services/AuthService";
import { useNavigate } from "react-router-dom";

function ProfilePage() {
    console.log("user anme")
    const [activeTab, setActiveTab] = useState("Overview");
    const [editing, setEditing] = useState(false);

    const [user, setUser] = useState<any>({
        name: "Ravi Tharun",
        email: "tharun@example.com",
        phone: "+91 9876543210",
        dob: "2003-08-15",
        city: "Bengaluru, India"
    });

    const navigation = [
        { name: "Overview", icon: CircleUserRound },
        { name: "My Bookings", icon: Ticket },
        { name: "Watchlist", icon: Heart },
        { name: "Payments", icon: CreditCard },
        { name: "Reviews", icon: Star },
        { name: "Notifications", icon: Bell },
        { name: "Security", icon: ShieldCheck },
        { name: "Settings", icon: Settings }
    ];

    const bookings = [
        {
            id: "CIN-82931",
            movie: "Interstellar",
            genre: "Sci-Fi • Adventure",
            theatre: "PVR Nexus, Koramangala",
            date: "15 Dec 2026",
            time: "06:30 PM",
            seats: "F5, F6",
            amount: "₹450",
            status: "Upcoming",
            image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
        },
        {
            id: "CIN-82920",
            movie: "Dune: Part Two",
            genre: "Sci-Fi • Action",
            theatre: "INOX, Garuda Mall",
            date: "05 Dec 2026",
            time: "03:15 PM",
            seats: "D4, D5",
            amount: "₹520",
            status: "Completed",
            image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg"
        }
    ];

    const watchlist = [
        {
            name: "The Batman",
            image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg"
        },
        {
            name: "Oppenheimer",
            image: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg"
        },
        {
            name: "Avatar",
            image: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg"
        }
    ];

    const updateUser = (key: any, value: any) => {
        setUser((prev: any) => ({ ...prev, [key]: value }));
    };
    const redirect = useNavigate()
    const handleLogout = () => {
        logout(redirect)
    };

    const renderOverview = () => (
        <div className="space-y-6">

            {/* STATS */}
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-5">
                {[
                    { label: "Total Bookings", value: "24", icon: Ticket, color: "text-violet-400" },
                    { label: "Movies Watched", value: "18", icon: Film, color: "text-blue-400" },
                    { label: "Watchlist", value: "12", icon: Heart, color: "text-pink-400" },
                    { label: "Reviews Given", value: "08", icon: Star, color: "text-yellow-400" }
                ].map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <div key={index} className="bg-[#191a28] border border-white/5 rounded-2xl p-4 sm:p-5">
                            <div className="flex justify-between items-center">
                                <div className={`p-2.5 rounded-xl bg-white/5 ${stat.color}`}>
                                    <Icon size={20} />
                                </div>
                                <span className="text-xs text-gray-500">All time</span>
                            </div>
                            <h2 className="text-2xl font-bold mt-4">{stat.value}</h2>
                            <p className="text-gray-400 text-xs sm:text-sm mt-1">{stat.label}</p>
                        </div>
                    );
                })}
            </div>

            {/* PERSONAL DETAILS */}
            <section className="bg-[#191a28] border border-white/5 rounded-2xl p-5 sm:p-7">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-lg font-semibold">Personal Information</h2>
                        <p className="text-gray-500 text-xs mt-1">Manage your personal details</p>
                    </div>
                    <button
                        onClick={() => setEditing(!editing)}
                        className="flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300"
                    >
                        {editing ? <X size={16} /> : <Pencil size={16} />}
                        {editing ? "Cancel" : "Edit"}
                    </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                    {[
                        { label: "Full Name", key: "name", icon: User },
                        { label: "Email Address", key: "email", icon: Mail },
                        { label: "Phone Number", key: "phone", icon: Phone },
                        { label: "Date of Birth", key: "dob", icon: CalendarDays },
                        { label: "Location", key: "city", icon: MapPin }
                    ].map(item => {
                        const Icon = item.icon;
                        return (
                            <div key={item.key} className="space-y-2">
                                <label className="text-xs text-gray-500">{item.label}</label>
                                <div className="flex items-center gap-3 bg-[#10111a] border border-white/5 rounded-xl px-4 py-3">
                                    <Icon size={17} className="text-violet-400 shrink-0" />
                                    {editing ? (
                                        <input
                                            type={item.key === "dob" ? "date" : "text"}
                                            value={user[item.key]}
                                            onChange={e => updateUser(item.key, e.target.value)}
                                            className="bg-transparent outline-none w-full text-sm text-white"
                                        />
                                    ) : (
                                        <span className="text-sm text-gray-300 break-all">{user[item.key]}</span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {editing && (
                    <div className="flex justify-end mt-6">
                        <button
                            onClick={() => setEditing(false)}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-sm font-medium"
                        >
                            <Check size={16} /> Save Changes
                        </button>
                    </div>
                )}
            </section>

            {/* RECENT BOOKINGS */}
            <section className="bg-[#191a28] border border-white/5 rounded-2xl p-5 sm:p-7">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="font-semibold text-lg">Recent Bookings</h2>
                        <p className="text-gray-500 text-xs mt-1">Your latest movie experiences</p>
                    </div>
                    <button onClick={() => setActiveTab("My Bookings")}
                        className="text-violet-400 text-xs flex items-center gap-1">
                        View All <ChevronRight size={15} />
                    </button>
                </div>

                <div className="space-y-4">
                    {bookings.map(booking => (
                        <div key={booking.id}
                            className="flex flex-col sm:flex-row gap-4 p-3 sm:p-4 bg-[#10111a] rounded-xl border border-white/5">
                            <img src={booking.image} alt={booking.movie}
                                className="w-full sm:w-24 h-36 sm:h-32 object-cover rounded-lg" />

                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between gap-2">
                                    <div>
                                        <h3 className="font-semibold">{booking.movie}</h3>
                                        <p className="text-xs text-gray-500 mt-1">{booking.genre}</p>
                                    </div>
                                    <span className={`text-xs h-fit px-2.5 py-1 rounded-full ${booking.status === "Upcoming"
                                        ? "bg-green-500/10 text-green-400"
                                        : "bg-blue-500/10 text-blue-400"
                                        }`}>
                                        {booking.status}
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-3 mt-4 text-xs text-gray-400">
                                    <p className="flex items-center gap-2"><MapPin size={14} /> {booking.theatre}</p>
                                    <p className="flex items-center gap-2"><CalendarDays size={14} /> {booking.date}</p>
                                    <p className="flex items-center gap-2"><Clock size={14} /> {booking.time}</p>
                                    <p className="flex items-center gap-2"><Armchair size={14} /> {booking.seats}</p>
                                </div>

                                <div className="flex justify-between mt-4 pt-3 border-t border-white/5">
                                    <span className="text-xs text-gray-500">{booking.id}</span>
                                    <span className="font-semibold text-sm">{booking.amount}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* WATCHLIST */}
            <section className="bg-[#191a28] border border-white/5 rounded-2xl p-5 sm:p-7">
                <div className="flex justify-between mb-5">
                    <div>
                        <h2 className="font-semibold text-lg">My Watchlist</h2>
                        <p className="text-gray-500 text-xs mt-1">Movies you want to watch</p>
                    </div>
                    <button onClick={() => setActiveTab("Watchlist")}
                        className="text-violet-400 text-xs flex items-center gap-1">
                        View All <ChevronRight size={15} />
                    </button>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-3">
                    {watchlist.map((movie, i) => (
                        <div key={i} className="group cursor-pointer">
                            <img src={movie.image} alt={movie.name}
                                className="w-full aspect-[2/3] object-cover rounded-xl group-hover:scale-[1.03] transition duration-300" />
                            <p className="text-xs sm:text-sm mt-2 font-medium truncate">{movie.name}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );

    const renderTab = () => {
        switch (activeTab) {
            case "Overview":
                return renderOverview();

            case "My Bookings":
                return (
                    <div className="bg-[#191a28] rounded-2xl p-6 border border-white/5">
                        <h2 className="text-lg font-semibold mb-5">My Movie Bookings</h2>
                        <div className="flex flex-wrap gap-3 mb-6">
                            {["All", "Upcoming", "Completed", "Cancelled"].map(status => (
                                <button key={status}
                                    className="px-4 py-2 rounded-xl bg-[#10111a] text-gray-400 text-xs hover:bg-violet-600 hover:text-white">
                                    {status}
                                </button>
                            ))}
                        </div>
                        <p className="text-gray-500 text-sm">Connect your booking API here to display all bookings.</p>
                    </div>
                );

            case "Watchlist":
                return (
                    <div className="bg-[#191a28] rounded-2xl p-5 sm:p-7 border border-white/5">
                        <h2 className="text-lg font-semibold mb-5">My Watchlist</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
                            {watchlist.map((movie, i) => (
                                <div key={i}>
                                    <img src={movie.image} alt={movie.name}
                                        className="w-full aspect-[2/3] object-cover rounded-xl" />
                                    <p className="text-sm mt-2">{movie.name}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                );

            case "Payments":
                return (
                    <div className="bg-[#191a28] rounded-2xl p-6 border border-white/5">
                        <CreditCard className="text-violet-400 mb-3" size={28} />
                        <h2 className="font-semibold text-lg">Payment Methods</h2>
                        <p className="text-sm text-gray-500 mt-2">Manage your payment methods and view transaction history.</p>
                    </div>
                );

            case "Reviews":
                return (
                    <div className="bg-[#191a28] rounded-2xl p-6 border border-white/5">
                        <Star className="text-yellow-400 mb-3" size={28} />
                        <h2 className="font-semibold text-lg">My Reviews & Ratings</h2>
                        <p className="text-sm text-gray-500 mt-2">Your movie reviews will appear here.</p>
                    </div>
                );

            case "Notifications":
                return (
                    <div className="bg-[#191a28] rounded-2xl p-6 border border-white/5">
                        <Bell className="text-violet-400 mb-3" size={28} />
                        <h2 className="font-semibold text-lg">Notification Preferences</h2>
                        <p className="text-sm text-gray-500 mt-2">Manage booking alerts, offers and movie updates.</p>
                    </div>
                );

            case "Security":
                return (
                    <div className="bg-[#191a28] rounded-2xl p-6 border border-white/5">
                        <Lock className="text-violet-400 mb-3" size={28} />
                        <h2 className="font-semibold text-lg">Account Security</h2>
                        <p className="text-sm text-gray-500 mt-2">Change your password and manage account security.</p>
                    </div>
                );

            case "Settings":
                return (
                    <div className="bg-[#191a28] rounded-2xl p-6 border border-white/5">
                        <Settings className="text-violet-400 mb-3" size={28} />
                        <h2 className="font-semibold text-lg">Account Settings</h2>
                        <p className="text-sm text-gray-500 mt-2">Manage your Cinevo account preferences.</p>
                    </div>
                );

            default:
                return renderOverview();
        }
    };

    return (
        <div className="min-h-screen bg-[#10111a] text-white">
            <UserRoleNavbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">

                {/* PAGE HEADER */}
                <div className="mb-8">
                    <p className="text-violet-400 text-xs font-semibold tracking-widest uppercase mb-2">
                        Cinevo / My Account
                    </p>
                    <h1 className="text-2xl sm:text-3xl font-bold">My Profile</h1>
                    <p className="text-gray-500 text-sm mt-2">
                        Manage your profile, bookings and movie preferences.
                    </p>
                </div>

                {/* PROFILE BANNER */}
                <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-[#29204c] via-[#241b43] to-[#191a28] p-5 sm:p-8 mb-8">
                    <div className="absolute -right-12 -top-20 w-64 h-64 rounded-full bg-violet-500/10 blur-3xl" />

                    <div className="relative flex flex-col sm:flex-row sm:items-center gap-5">
                        <div className="relative w-fit">
                            <div className="w-24 h-24 rounded-2xl bg-violet-600 flex items-center justify-center text-3xl font-bold shadow-lg shadow-violet-900/40">
                                {user.name.split(" ").map((n
                                    : any) => n[0]).join("").slice(0, 2).toUpperCase()}
                            </div>
                            <button className="absolute -bottom-2 -right-2 p-2 bg-[#10111a] rounded-full border border-white/20 text-violet-400">
                                <Camera size={15} />
                            </button>
                        </div>
                        <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-3">
                                <h2 className="text-2xl font-bold">{user.name}</h2>
                                <span className="text-xs bg-violet-500/20 text-violet-300 px-3 py-1 rounded-full">
                                    <Star size={12} className="inline mr-1" /> Cinevo Member
                                </span>
                            </div>
                            <p className="text-gray-400 text-sm mt-2">{user.email}</p>
                            <p className="text-gray-500 text-xs mt-2 flex items-center gap-2">
                                <MapPin size={13} /> {user.city}
                            </p>
                        </div>

                        <button
                            onClick={() => {
                                setActiveTab("Overview");
                                setEditing(true);
                            }}
                            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-sm transition"
                        >
                            <Pencil size={15} /> Edit Profile
                        </button>
                    </div>
                </section>

                {/* RESPONSIVE NAVIGATION */}
                <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
                    {navigation.map(item => {
                        const Icon = item.icon;
                        const selected = activeTab === item.name;

                        return (
                            <button
                                key={item.name}
                                onClick={() => {
                                    setActiveTab(item.name);
                                    setEditing(false);
                                }}
                                className={`flex items-center gap-2 whitespace-nowrap px-4 py-3 rounded-xl text-sm transition ${selected
                                    ? "bg-violet-600 text-white shadow-lg shadow-violet-900/20"
                                    : "bg-[#191a28] text-gray-400 hover:text-white hover:bg-[#222337]"
                                    }`}
                            >
                                <Icon size={16} />
                                {item.name}
                            </button>
                        );
                    })}
                </div>

                {/* MAIN CONTENT */}
                <div>
                    {renderTab()}
                </div>

                {/* LOGOUT */}
                <div className="mt-8 flex justify-end">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm px-4 py-3 rounded-xl hover:bg-red-500/10 transition"
                    >
                        <LogOut size={17} /> Logout from Cinevo
                    </button>
                </div>

                <footer className="text-center text-xs text-gray-600 py-8">
                    © 2026 Cinevo. Your movie experience, your way.
                </footer>

            </main>
        </div>
    );
}

export default ProfilePage;
