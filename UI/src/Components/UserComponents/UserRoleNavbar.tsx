
import { useState } from "react";
import {
    FaHome,
    FaFilm,
    FaTheaterMasks,
    FaUsers,
    FaTicketAlt,
    FaUser,
    FaBars,
    FaTimes,
    FaMapMarkerAlt,

} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import LocationList from "../LocationList";
import type { RootState } from "../../Store/store";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "recharts/types/state/store";
import { Setnavigation } from "../../Store/Navigation";
import PageReload from "../PageReload";


function UserRoleNavbar() {
    const navigationPage = useSelector((state: RootState) => state.counter);
    console.log(navigationPage.Navigation_page + "COUT")
    const activePage: any = navigationPage.Navigation_page
    console.log(activePage + "tharun activePage")
    const dispatch = useDispatch<AppDispatch>();


    const [____, setActive] = useState("home");
    const [mobileOpen, setMobileOpen] = useState(false);
    const [location, setLocation] = useState("Bengaluru");

    const navItems = [
        { id: "home", label: "Home", icon: FaHome, path: "/explore/home" },
        { id: "Movies", label: "Movies", icon: FaFilm, path: "/explore/Movies" },
        { id: "Theatres", label: "Theatres", icon: FaTheaterMasks, path: "/explore/Theatres" },
        { id: "GroupBooking", label: "Group Booking", icon: FaUsers, path: "/user/GroupBooking" },
        { id: "Booking", label: "My Bookings", icon: FaTicketAlt, path: "/user/Booking" },
        { id: "Profile", label: "Profile", icon: FaUser, path: "/User/Profile" }
    ];

    const goTo = (id: Number | any) => {
        setActive(id);
        setMobileOpen(false);

    };
    const renavigate = useNavigate();
    const [islocationpoup, setislocationpoup] = useState(false)

    const HandelLocation = () => {

        setislocationpoup((prev) => !prev)
    }

    const redirect = useNavigate();
    const HandelRedirect = (page: any, route: any, e: any) => {

        console.log({ page, route })
        e.preventDefault()

        dispatch(Setnavigation(page));

        redirect(route)


    }
    return (
        <>
            <PageReload></PageReload>

            {islocationpoup && <>
                <LocationList islocationpoup={islocationpoup} onclose={() => setislocationpoup(false)} />


            </>
            }
            <header className="sticky top-0 z-50 w-full bg-[#10111a]/95 backdrop-blur-xl border-b border-white/[0.08] shadow-lg shadow-black/10">

                <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-8">

                    <div className="h-[68px] flex items-center justify-between gap-3">

                        {/* LOGO */}
                        <button
                            onClick={() => renavigate("/explore/home")}
                            className="flex items-center gap-2 shrink-0"
                        >
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-violet-600/20">
                                C
                            </div>

                            <span className="text-xl sm:text-2xl font-black text-white tracking-wider">
                                CINE<span className="text-violet-400">VO</span>
                            </span>
                        </button>

                        {/* DESKTOP NAVIGATION */}
                        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = item.id === activePage
                                console.log(isActive)
                                return (
                                    // <Link to={item.path}>
                                    <button
                                        key={item.id}

                                        className={`relative flex items-center gap-2 px-3 xl:px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${isActive
                                            ? "text-violet-400 bg-violet-500/10"
                                            : "text-gray-400 hover:text-white hover:bg-white/5"
                                            }`}
                                        onClick={(e) => HandelRedirect(item.label, item.path, e)}
                                    >
                                        <Icon className="text-base" />
                                        <span>{item.label} </span>

                                        {isActive && (
                                            <span className="absolute bottom-0 left-4 right-4 h-[2px] rounded-full bg-violet-500" />
                                        )}
                                    </button>
                                    // </Link>
                                );
                            })}
                        </nav>

                        {/* RIGHT SECTION */}
                        <div className="flex items-center gap-2 sm:gap-3">

                            {/* LOCATION */}
                            <div className="hidden sm:flex items-center gap-2 bg-[#20212c] border border-white/10 rounded-xl px-3 py-2 text-gray-300 hover:border-violet-500/40 transition">
                                <FaMapMarkerAlt className="text-violet-400 text-sm shrink-0" />

                                <button
                                    value={location}
                                    onClick={HandelLocation} className="bg-transparent text-sm outline-none cursor-pointer max-w-[110px] text-gray-200"
                                >
                                    Bengaluru
                                </button>
                            </div>

                            {/* PROFILE */}
                            <button
                                onClick={() => goTo("profile")}
                                aria-label="Open profile"
                                className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-violet-500/30 to-purple-600/20 text-violet-300 border border-violet-500/30 hover:bg-violet-500/30 transition font-bold"
                            >
                                <FaUser />
                            </button>

                            {/* MOBILE MENU BUTTON */}
                            <button
                                onClick={() => setMobileOpen(!mobileOpen)}
                                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                                aria-expanded={mobileOpen}
                                className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition"
                            >
                                {mobileOpen ? (
                                    <FaTimes className="text-lg" />
                                ) : (
                                    <FaBars className="text-lg" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* MOBILE / TABLET NAVIGATION */}
                    <div
                        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileOpen
                            ? "max-h-[450px] opacity-100 pb-4"
                            : "max-h-0 opacity-0"
                            }`}
                    >
                        <div className="border-t border-white/10 pt-3 space-y-1">

                            {navItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = item.id === activePage

                                return (
                                    <button
                                        key={item.id}

                                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${isActive
                                            ? "bg-violet-500/15 text-violet-400"
                                            : "text-gray-400 hover:text-white hover:bg-white/5"
                                            }`}
                                        onClick={(e) => HandelRedirect(item.label, item.path, e)}
                                    >
                                        <Icon className="text-lg" />
                                        <span>{item.label}</span>

                                        {isActive && (
                                            <span className="ml-auto w-2 h-2 rounded-full bg-violet-400" />
                                        )}
                                    </button>
                                );
                            })}

                            {/* MOBILE LOCATION */}
                            <div className="sm:hidden flex items-center gap-3 px-4 py-3 text-gray-300 border-t border-white/10 mt-2">
                                <FaMapMarkerAlt className="text-violet-400" />

                                <select
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    className="flex-1 bg-transparent text-sm outline-none"
                                >
                                    <option className="bg-[#20212c]">Bengaluru</option>
                                    <option className="bg-[#20212c]">Hyderabad</option>
                                    <option className="bg-[#20212c]">Chennai</option>
                                    <option className="bg-[#20212c]">Mumbai</option>
                                    <option className="bg-[#20212c]">Delhi</option>
                                </select>
                            </div>
                        </div>
                    </div>

                </div>
            </header>
        </>
    );
}

export default UserRoleNavbar;
