
import React from "react";
import {
    FaMapMarkerAlt,
    FaSearch,
    FaStar,
    FaTicketAlt,
    FaParking,
    FaUtensils,
    FaWheelchair,
    FaFilter,
    FaLocationArrow,
    FaChevronRight,
    FaHeart,
    FaRegClock
} from "react-icons/fa";

import Footer from "../../Components/UserComponents/Footer";
import UserRoleNavbar from "../../Components/UserComponents/UserRoleNavbar";

const theaters = [
    {
        id: 1,
        name: "PVR Cinemas",
        location: "Forum Mall, Koramangala",
        city: "Bengaluru",
        distance: "2.4 km away",
        rating: "4.5",
        reviews: "2.4k reviews",
        screens: 8,
        price: "₹180 onwards",
        image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=900",
        facilities: ["Parking", "Food Court", "Accessible"],
        status: "Open Today"
    },
    {
        id: 2,
        name: "INOX Megaplex",
        location: "Garuda Mall, Magrath Road",
        city: "Bengaluru",
        distance: "4.1 km away",
        rating: "4.3",
        reviews: "1.8k reviews",
        screens: 6,
        price: "₹160 onwards",
        image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=900",
        facilities: ["Parking", "Food Court", "Accessible"],
        status: "Open Today"
    },
    {
        id: 3,
        name: "Cinepolis",
        location: "Royal Meenakshi Mall",
        city: "Bengaluru",
        distance: "6.8 km away",
        rating: "4.6",
        reviews: "3.1k reviews",
        screens: 7,
        price: "₹200 onwards",
        image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=900",
        facilities: ["Parking", "Food Court"],
        status: "Open Today"
    },
    {
        id: 4,
        name: "PVR Superplex",
        location: "Phoenix Marketcity, Whitefield",
        city: "Bengaluru",
        distance: "9.2 km away",
        rating: "4.4",
        reviews: "2.1k reviews",
        screens: 9,
        price: "₹220 onwards",
        image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=900",
        facilities: ["Parking", "Food Court", "Accessible"],
        status: "Open Today"
    },
    {
        id: 5,
        name: "Cinepolis Central",
        location: "Mantri Square Mall, Malleshwaram",
        city: "Bengaluru",
        distance: "11 km away",
        rating: "4.2",
        reviews: "1.2k reviews",
        screens: 5,
        price: "₹150 onwards",
        image: "https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?w=900",
        facilities: ["Parking", "Food Court"],
        status: "Open Today"
    },
    {
        id: 6,
        name: "PVR Orion Mall",
        location: "Orion Mall, Rajajinagar",
        city: "Bengaluru",
        distance: "12 km away",
        rating: "4.7",
        reviews: "3.5k reviews",
        screens: 8,
        price: "₹190 onwards",
        image: "https://images.unsplash.com/photo-1505685296765-3a2736de412f?w=900",
        facilities: ["Parking", "Food Court", "Accessible"],
        status: "Open Today"
    }
];

const Theater = () => {
    return (
        <div className="min-h-screen bg-[#10111a] text-white">

            <UserRoleNavbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

                {/* PAGE HEADER */}
                <section className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">

                    <div>
                        <div className="flex items-center gap-2 text-violet-400 text-xs font-semibold uppercase tracking-[0.2em] mb-3">
                            <FaMapMarkerAlt />
                            Discover Theatres
                        </div>

                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
                            Find Theatres <span className="text-violet-400">Near You</span>
                        </h1>

                        <p className="text-gray-400 text-sm mt-3 max-w-xl">
                            Explore nearby cinemas, compare facilities, and find
                            the perfect place for your next movie experience.
                        </p>
                    </div>

                    {/* LOCATION SELECTOR */}
                    <div className="flex items-center gap-3 bg-[#171923] border border-white/10 rounded-xl px-4 py-3 w-full lg:w-auto">
                        <div className="bg-violet-500/10 p-2.5 rounded-lg">
                            <FaMapMarkerAlt className="text-violet-400" />
                        </div>

                        <div className="flex-1">
                            <p className="text-[11px] text-gray-500">Your location</p>
                            <select className="bg-transparent text-sm text-white outline-none w-full cursor-pointer">
                                <option className="bg-[#171923]">Bengaluru, India</option>
                                <option className="bg-[#171923]">Electronic City</option>
                                <option className="bg-[#171923]">Koramangala</option>
                                <option className="bg-[#171923]">Whitefield</option>
                                <option className="bg-[#171923]">Indiranagar</option>
                            </select>
                        </div>

                        <FaLocationArrow className="text-violet-400" />
                    </div>

                </section>

                {/* SEARCH AND FILTER */}
                <section className="bg-[#171923] border border-white/5 rounded-2xl p-4 sm:p-5">

                    <div className="flex flex-col md:flex-row gap-3">

                        <div className="relative flex-1">
                            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                            <input
                                type="text"
                                placeholder="Search theatre, mall or location..."
                                className="w-full bg-[#10111a] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-gray-500 outline-none focus:border-violet-500 transition"
                            />
                        </div>

                        <button className="flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-xl text-sm font-medium transition">
                            <FaFilter />
                            Filters
                        </button>

                    </div>

                    {/* FILTER TAGS */}
                    <div className="flex flex-wrap items-center gap-2 mt-4">
                        <span className="text-xs text-gray-500 mr-1">Popular:</span>

                        {["All Theatres", "Nearest", "Top Rated", "IMAX", "4DX", "Dolby Atmos"].map((filter, index) => (
                            <button
                                key={filter}
                                className={`px-4 py-2 rounded-full text-xs font-medium border transition ${index === 0
                                    ? "bg-violet-600 border-violet-600 text-white"
                                    : "bg-[#10111a] border-white/10 text-gray-400 hover:border-violet-500 hover:text-white"
                                    }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>

                </section>

                {/* RESULTS HEADER */}
                <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                    <div>
                        <h2 className="text-xl font-semibold">Nearby Theatres</h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Showing {theaters.length} theatres around Bengaluru
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">Sort by</span>
                        <select className="bg-[#171923] border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-300 outline-none">
                            <option>Recommended</option>
                            <option>Nearest First</option>
                            <option>Top Rated</option>
                            <option>Price: Low to High</option>
                        </select>
                    </div>

                </section>

                {/* THEATRE CARDS */}
                <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

                    {theaters.map((theater) => (

                        <div
                            key={theater.id}
                            className="group bg-[#171923] border border-white/5 rounded-2xl overflow-hidden hover:border-violet-500/40 transition duration-300"
                        >

                            {/* THEATRE IMAGE */}
                            <div className="relative h-48 overflow-hidden">

                                <img
                                    src={theater.image}
                                    alt={theater.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                                <span className="absolute top-3 left-3 bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 text-[11px] font-medium px-3 py-1.5 rounded-full">
                                    {theater.status}
                                </span>

                                <button className="absolute top-3 right-3 bg-black/50 hover:bg-violet-600 p-2.5 rounded-full text-white transition">
                                    <FaHeart size={13} />
                                </button>

                                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                                    <div>
                                        <h3 className="text-xl font-bold text-white">
                                            {theater.name}
                                        </h3>
                                        <p className="text-xs text-gray-300 mt-1">
                                            {theater.location}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-1 bg-black/60 px-2.5 py-1.5 rounded-lg text-xs">
                                        <FaStar className="text-yellow-400" />
                                        <span className="font-semibold">{theater.rating}</span>
                                    </div>
                                </div>

                            </div>

                            {/* THEATRE DETAILS */}
                            <div className="p-5">

                                <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                                    <span className="flex items-center gap-2">
                                        <FaMapMarkerAlt className="text-violet-400" />
                                        {theater.distance}
                                    </span>

                                    <span>{theater.reviews}</span>
                                </div>

                                <div className="grid grid-cols-2 gap-3 mb-4">

                                    <div className="bg-[#10111a] rounded-xl p-3">
                                        <p className="text-[11px] text-gray-500">Screens</p>
                                        <p className="text-sm font-semibold mt-1">
                                            {theater.screens} Screens
                                        </p>
                                    </div>

                                    <div className="bg-[#10111a] rounded-xl p-3">
                                        <p className="text-[11px] text-gray-500">Ticket Price</p>
                                        <p className="text-sm font-semibold mt-1">
                                            {theater.price}
                                        </p>
                                    </div>

                                </div>

                                {/* FACILITIES */}
                                <div className="flex flex-wrap gap-2 mb-5">

                                    {theater.facilities.map((facility) => (
                                        <span
                                            key={facility}
                                            className="flex items-center gap-1.5 text-[11px] text-gray-400 bg-white/5 px-2.5 py-1.5 rounded-lg"
                                        >
                                            {facility === "Parking" && <FaParking />}
                                            {facility === "Food Court" && <FaUtensils />}
                                            {facility === "Accessible" && <FaWheelchair />}
                                            {facility}
                                        </span>
                                    ))}

                                </div>

                                {/* FOOTER */}
                                <div className="border-t border-white/5 pt-4 flex items-center justify-between">

                                    <div>
                                        <p className="text-[11px] text-gray-500">
                                            Customer rating
                                        </p>
                                        <p className="text-sm font-semibold text-white mt-1">
                                            {theater.rating} / 5.0
                                        </p>
                                    </div>

                                    <button className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-lg transition">
                                        View Theatre
                                        <FaChevronRight size={10} />
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </section>

                {/* BOTTOM INFORMATION */}
                <section className="bg-gradient-to-r from-violet-950/50 to-[#171923] border border-violet-500/20 rounded-2xl p-5 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-5">

                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex bg-violet-500/10 p-4 rounded-xl">
                            <FaTicketAlt className="text-violet-400 text-2xl" />
                        </div>

                        <div>
                            <h3 className="font-semibold text-white">
                                Ready for your next movie?
                            </h3>
                            <p className="text-sm text-gray-400 mt-1">
                                Find a theatre and enjoy the big-screen experience.
                            </p>
                        </div>
                    </div>

                    <button className="flex items-center gap-2 text-sm bg-white text-gray-900 hover:bg-gray-200 font-semibold px-5 py-3 rounded-xl transition whitespace-nowrap">
                        Explore Movies
                        <FaChevronRight size={11} />
                    </button>

                </section>

            </main>

            <Footer />

        </div>
    );
};

export default Theater;
