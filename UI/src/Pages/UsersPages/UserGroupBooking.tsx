
import React from "react";
import {
    FaUsers,
    FaUserPlus,
    FaFilm,
    FaCalendarAlt,
    FaClock,
    FaMapMarkerAlt,
    FaTicketAlt,
    FaPlus,
    FaArrowRight,
    FaSearch,
    FaCopy,
    FaLock,
    FaGlobe,
    FaCrown,
    FaUserFriends,
    FaCheckCircle,
    FaStar,
    FaLink,
    FaTimes
} from "react-icons/fa";

import Footer from "../../Components/UserComponents/Footer";
import UserRoleNavbar from "../../Components/UserComponents/UserRoleNavbar";

const movies = [
    {
        id: 1,
        name: "Interstellar",
        genre: "Sci-Fi / Adventure",
        rating: "8.7",
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    },
    {
        id: 2,
        name: "Inception",
        genre: "Action / Sci-Fi",
        rating: "8.8",
        image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
    },
    {
        id: 3,
        name: "The Dark Knight",
        genre: "Action / Crime",
        rating: "9.0",
        image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
    },
    {
        id: 4,
        name: "Dune: Part Two",
        genre: "Adventure / Sci-Fi",
        rating: "8.5",
        image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg"
    }
];

const groups = [
    {
        id: 1,
        name: "Weekend Movie Squad",
        movie: "Interstellar",
        theatre: "PVR Cinemas, Bengaluru",
        date: "Dec 05, 2026",
        time: "7:30 PM",
        members: 4,
        maxMembers: 6,
        host: "Arjun",
        status: "Open",
        code: "CINE24",
        avatars: ["A", "R", "S", "K"]
    },
    {
        id: 2,
        name: "Friday Night Movies",
        movie: "Inception",
        theatre: "INOX, Bengaluru",
        date: "Dec 06, 2026",
        time: "6:00 PM",
        members: 3,
        maxMembers: 5,
        host: "Rahul",
        status: "Open",
        code: "MOVIE56",
        avatars: ["R", "P", "M"]
    },
    {
        id: 3,
        name: "Movie Lovers Club",
        movie: "Dune: Part Two",
        theatre: "Cinepolis, Bengaluru",
        date: "Dec 07, 2026",
        time: "8:00 PM",
        members: 5,
        maxMembers: 6,
        host: "Kiran",
        status: "Almost Full",
        code: "DUNE89",
        avatars: ["K", "A", "V", "S", "R"]
    }
];

function UserGroupBooking() {
    return (
        <div className="min-h-screen bg-[#10111a] text-white">

            <UserRoleNavbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

                {/* PAGE HEADER */}
                <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                    <div>
                        <div className="flex items-center gap-2 text-violet-400 text-xs font-bold uppercase tracking-[0.2em] mb-3">
                            <FaUsers />
                            Cinevo Community
                        </div>

                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
                            Movie <span className="text-violet-400">Group Booking</span>
                        </h1>

                        <p className="text-gray-400 text-sm mt-3 max-w-xl">
                            Create your own movie group or join friends and other
                            movie lovers for your next big-screen experience.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 bg-[#171923] border border-white/5 rounded-xl p-4">
                        <div className="bg-violet-500/10 p-3 rounded-xl">
                            <FaUserFriends className="text-violet-400 text-xl" />
                        </div>
                        <div>
                            <p className="text-xl font-bold">120+</p>
                            <p className="text-xs text-gray-400">Active movie groups</p>
                        </div>
                    </div>

                </section>

                {/* QUICK STEPS */}
                <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                    {[
                        { number: "01", title: "Choose a Movie", icon: <FaFilm />, description: "Select what everyone wants to watch." },
                        { number: "02", title: "Invite Friends", icon: <FaUserPlus />, description: "Share your group invitation." },
                        { number: "03", title: "Book Together", icon: <FaTicketAlt />, description: "Pick seats and enjoy the movie." }
                    ].map((step) => (
                        <div key={step.number} className="flex items-center gap-4 bg-[#171923] border border-white/5 rounded-xl p-4">
                            <div className="bg-violet-500/10 text-violet-400 p-3 rounded-xl text-lg">
                                {step.icon}
                            </div>
                            <div>
                                <p className="text-sm font-semibold">{step.number}. {step.title}</p>
                                <p className="text-xs text-gray-500 mt-1">{step.description}</p>
                            </div>
                        </div>
                    ))}

                </section>

                {/* CREATE AND JOIN GROUP */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

                    {/* CREATE GROUP */}
                    <div className="bg-[#171923] border border-white/5 rounded-2xl overflow-hidden">

                        <div className="p-5 sm:p-6 border-b border-white/5 flex items-center gap-3">
                            <div className="bg-violet-500/10 p-3 rounded-xl">
                                <FaPlus className="text-violet-400" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold">Create a Movie Group</h2>
                                <p className="text-xs text-gray-500 mt-1">
                                    Plan a movie experience with your friends.
                                </p>
                            </div>
                        </div>

                        <div className="p-5 sm:p-6 space-y-5">

                            {/* GROUP NAME */}
                            <div>
                                <label className="text-sm font-medium text-gray-300 block mb-2">
                                    Group Name
                                </label>
                                <div className="relative">
                                    <FaUsers className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="text"
                                        placeholder="e.g. Weekend Movie Squad"
                                        className="w-full bg-[#10111a] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm outline-none focus:border-violet-500"
                                    />
                                </div>
                            </div>

                            {/* SELECT MOVIE */}
                            <div>
                                <label className="text-sm font-medium text-gray-300 block mb-3">
                                    Select Movie
                                </label>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {movies.map((movie, index) => (
                                        <label key={movie.id} className="relative cursor-pointer group">
                                            <input
                                                type="radio"
                                                name="selectedMovie"
                                                defaultChecked={index === 0}
                                                className="peer sr-only"
                                            />

                                            <div className="rounded-xl overflow-hidden border-2 border-transparent peer-checked:border-violet-500 peer-checked:ring-1 peer-checked:ring-violet-500 transition">
                                                <img
                                                    src={movie.image}
                                                    alt={movie.name}
                                                    className="w-full h-32 sm:h-36 object-cover"
                                                />

                                                <div className="bg-[#10111a] p-2">
                                                    <p className="text-xs font-semibold truncate">{movie.name}</p>
                                                    <p className="text-[10px] text-gray-500 mt-1 flex items-center gap-1">
                                                        <FaStar className="text-yellow-400" />
                                                        {movie.rating}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="absolute top-2 right-2 bg-violet-600 rounded-full p-1 opacity-0 peer-checked:opacity-100">
                                                <FaCheckCircle size={12} />
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* THEATRE */}
                            <div>
                                <label className="text-sm font-medium text-gray-300 block mb-2">
                                    Select Theatre
                                </label>
                                <div className="relative">
                                    <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <select className="w-full appearance-none bg-[#10111a] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-gray-300 outline-none focus:border-violet-500">
                                        <option>Select a theatre</option>
                                        <option>PVR Cinemas - Bengaluru</option>
                                        <option>INOX - Garuda Mall</option>
                                        <option>Cinepolis - Royal Meenakshi</option>
                                        <option>PVR - Orion Mall</option>
                                    </select>
                                </div>
                            </div>

                            {/* DATE AND TIME */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-300 block mb-2">
                                        Movie Date
                                    </label>
                                    <div className="relative">
                                        <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                        <input
                                            type="date"
                                            className="w-full bg-[#10111a] border border-white/10 rounded-xl pl-11 pr-3 py-3 text-sm text-gray-300 outline-none focus:border-violet-500 [color-scheme:dark]"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-gray-300 block mb-2">
                                        Show Time
                                    </label>
                                    <div className="relative">
                                        <FaClock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                        <select className="w-full bg-[#10111a] border border-white/10 rounded-xl pl-11 pr-3 py-3 text-sm text-gray-300 outline-none focus:border-violet-500">
                                            <option>Select time</option>
                                            <option>10:00 AM</option>
                                            <option>1:30 PM</option>
                                            <option>4:30 PM</option>
                                            <option>7:30 PM</option>
                                            <option>10:00 PM</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* MEMBER COUNT */}
                            <div>
                                <label className="text-sm font-medium text-gray-300 block mb-2">
                                    Maximum Group Members
                                </label>

                                <div className="grid grid-cols-4 gap-2">
                                    {[2, 4, 6, 8].map((count, index) => (
                                        <label key={count} className="cursor-pointer">
                                            <input
                                                type="radio"
                                                name="memberCount"
                                                defaultChecked={index === 1}
                                                className="peer sr-only"
                                            />
                                            <div className="bg-[#10111a] border border-white/10 peer-checked:border-violet-500 peer-checked:bg-violet-500/10 rounded-xl py-3 text-center text-sm text-gray-400 peer-checked:text-violet-400 transition">
                                                <FaUsers className="mx-auto mb-1" />
                                                {count} Members
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* PRIVACY */}
                            <div>
                                <label className="text-sm font-medium text-gray-300 block mb-2">
                                    Group Privacy
                                </label>

                                <div className="grid grid-cols-2 gap-3">
                                    <label className="cursor-pointer">
                                        <input type="radio" name="privacy" defaultChecked className="peer sr-only" />
                                        <div className="bg-[#10111a] border border-white/10 peer-checked:border-violet-500 peer-checked:bg-violet-500/10 rounded-xl p-3 flex items-center gap-3">
                                            <FaGlobe className="text-violet-400" />
                                            <div>
                                                <p className="text-xs font-semibold">Public</p>
                                                <p className="text-[10px] text-gray-500">Anyone can join</p>
                                            </div>
                                        </div>
                                    </label>

                                    <label className="cursor-pointer">
                                        <input type="radio" name="privacy" className="peer sr-only" />
                                        <div className="bg-[#10111a] border border-white/10 peer-checked:border-violet-500 peer-checked:bg-violet-500/10 rounded-xl p-3 flex items-center gap-3">
                                            <FaLock className="text-violet-400" />
                                            <div>
                                                <p className="text-xs font-semibold">Private</p>
                                                <p className="text-[10px] text-gray-500">Invite only</p>
                                            </div>
                                        </div>
                                    </label>
                                </div>
                            </div>

                            {/* CREATE BUTTON */}
                            <button className="w-full flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 py-3.5 rounded-xl font-semibold text-sm transition">
                                <FaPlus />
                                Create Movie Group
                            </button>

                            <p className="text-[11px] text-center text-gray-500">
                                You will become the group host after creating the group.
                            </p>

                        </div>
                    </div>

                    {/* JOIN GROUP */}
                    <div className="space-y-5">

                        <div className="bg-[#171923] border border-white/5 rounded-2xl overflow-hidden">

                            <div className="p-5 sm:p-6 border-b border-white/5 flex items-center gap-3">
                                <div className="bg-emerald-500/10 p-3 rounded-xl">
                                    <FaUserPlus className="text-emerald-400" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold">Join a Movie Group</h2>
                                    <p className="text-xs text-gray-500 mt-1">
                                        Have an invitation code? Join your friends.
                                    </p>
                                </div>
                            </div>

                            <div className="p-5 sm:p-6">

                                <label className="text-sm font-medium text-gray-300 block mb-2">
                                    Enter Group Code
                                </label>

                                <div className="flex flex-col sm:flex-row gap-3">
                                    <div className="relative flex-1">
                                        <FaTicketAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                        <input
                                            type="text"
                                            placeholder="Enter code (e.g. CINE24)"
                                            className="w-full bg-[#10111a] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm outline-none focus:border-violet-500"
                                        />
                                    </div>

                                    <button className="bg-emerald-600 hover:bg-emerald-700 px-6 py-3 rounded-xl text-sm font-semibold transition whitespace-nowrap">
                                        Join Group
                                    </button>
                                </div>

                                <div className="flex items-center gap-3 my-5">
                                    <div className="h-px flex-1 bg-white/10" />
                                    <span className="text-xs text-gray-500">OR EXPLORE GROUPS</span>
                                    <div className="h-px flex-1 bg-white/10" />
                                </div>

                                <div className="relative">
                                    <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="text"
                                        placeholder="Search groups or movies..."
                                        className="w-full bg-[#10111a] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm outline-none focus:border-violet-500"
                                    />
                                </div>

                            </div>
                        </div>

                        {/* AVAILABLE GROUPS */}
                        <div className="bg-[#171923] border border-white/5 rounded-2xl overflow-hidden">

                            <div className="p-5 border-b border-white/5 flex items-center justify-between">
                                <div>
                                    <h2 className="font-bold">Available Groups</h2>
                                    <p className="text-xs text-gray-500 mt-1">
                                        Find people to watch movies with.
                                    </p>
                                </div>
                                <span className="text-xs text-violet-400 bg-violet-500/10 px-3 py-1.5 rounded-full">
                                    {groups.length} Groups
                                </span>
                            </div>

                            <div className="p-4 space-y-4">

                                {groups.map((group) => (
                                    <div
                                        key={group.id}
                                        className="bg-[#10111a] border border-white/5 rounded-xl p-4 hover:border-violet-500/30 transition"
                                    >

                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <h3 className="text-sm font-semibold">{group.name}</h3>
                                                <p className="text-xs text-violet-400 mt-1">
                                                    {group.movie}
                                                </p>
                                            </div>

                                            <span className={`text-[10px] px-2.5 py-1 rounded-full whitespace-nowrap ${group.status === "Open"
                                                    ? "bg-emerald-500/10 text-emerald-400"
                                                    : "bg-orange-500/10 text-orange-400"
                                                }`}>
                                                {group.status}
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3 mt-4 text-xs text-gray-400">
                                            <p className="flex items-center gap-2">
                                                <FaCalendarAlt className="text-violet-400" />
                                                {group.date}
                                            </p>
                                            <p className="flex items-center gap-2">
                                                <FaClock className="text-violet-400" />
                                                {group.time}
                                            </p>
                                            <p className="flex items-center gap-2 col-span-2">
                                                <FaMapMarkerAlt className="text-violet-400" />
                                                {group.theatre}
                                            </p>
                                        </div>

                                        <div className="border-t border-white/5 mt-4 pt-4 flex flex-wrap items-center justify-between gap-3">

                                            <div>
                                                <div className="flex items-center">
                                                    {group.avatars.map((avatar, index) => (
                                                        <div
                                                            key={index}
                                                            className="w-7 h-7 rounded-full bg-violet-500/20 border-2 border-[#10111a] -ml-1 first:ml-0 flex items-center justify-center text-[10px] font-bold text-violet-300"
                                                        >
                                                            {avatar}
                                                        </div>
                                                    ))}
                                                    <span className="text-[11px] text-gray-400 ml-2">
                                                        {group.members}/{group.maxMembers} members
                                                    </span>
                                                </div>

                                                <p className="text-[10px] text-gray-500 mt-2 flex items-center gap-1">
                                                    <FaCrown className="text-yellow-500" />
                                                    Hosted by {group.host}
                                                </p>
                                            </div>

                                            <button
                                                disabled={group.members >= group.maxMembers}
                                                className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 disabled:bg-gray-700 disabled:text-gray-400 px-4 py-2 rounded-lg text-xs font-semibold transition"
                                            >
                                                Join <FaArrowRight size={10} />
                                            </button>

                                        </div>

                                        {/* MEMBER PROGRESS */}
                                        <div className="mt-4">
                                            <div className="flex justify-between text-[10px] text-gray-500 mb-2">
                                                <span>Group capacity</span>
                                                <span>{Math.round((group.members / group.maxMembers) * 100)}%</span>
                                            </div>
                                            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-violet-500 rounded-full"
                                                    style={{ width: `${(group.members / group.maxMembers) * 100}%` }}
                                                />
                                            </div>
                                        </div>

                                    </div>
                                ))}

                            </div>
                        </div>

                    </div>

                </section>

                {/* BOTTOM INFO */}
                <section className="bg-gradient-to-r from-violet-950/40 to-[#171923] border border-violet-500/20 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-violet-500/10 p-3 rounded-xl">
                            <FaLink className="text-violet-400 text-xl" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-sm">Invite your friends</h3>
                            <p className="text-xs text-gray-400 mt-1">
                                Share your group link and make movie plans together.
                            </p>
                        </div>
                    </div>

                    <button className="flex items-center gap-2 bg-white text-gray-900 hover:bg-gray-200 px-5 py-3 rounded-xl text-sm font-semibold transition">
                        <FaCopy />
                        Share Invitation
                    </button>
                </section>

            </main>

            <Footer />

        </div>
    );
}

export default UserGroupBooking;
