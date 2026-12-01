
import React from "react";
import {
    FaTicketAlt,
    FaFilm,
    FaCalendarAlt,
    FaClock,
    FaMapMarkerAlt,
    FaChair,
    FaRupeeSign,
    FaCheckCircle,
    FaTimesCircle,
    FaDownload,
    FaArrowRight,
    FaSearch,
    FaHistory,
    FaUsers,
    FaReceipt,
    FaStar
} from "react-icons/fa";

import Footer from "../../Components/UserComponents/Footer";
import UserRoleNavbar from "../../Components/UserComponents/UserRoleNavbar";
import { Link } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

const bookings = [
    {
        id: "CNV10245",
        movie: "Interstellar",
        genre: "Sci-Fi / Adventure",
        theatre: "PVR Cinemas",
        location: "Forum Mall, Koramangala",
        date: "Dec 04, 2026",
        time: "7:30 PM",
        seats: ["A5", "A6"],
        amount: 450,
        payment: "Paid",
        status: "Confirmed",
        type: "Upcoming",
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    },
    {
        id: "CNV10246",
        movie: "Inception",
        genre: "Action / Sci-Fi",
        theatre: "INOX Megaplex",
        location: "Garuda Mall, Bengaluru",
        date: "Dec 08, 2026",
        time: "6:30 PM",
        seats: ["B4", "B5"],
        amount: 500,
        payment: "Paid",
        status: "Confirmed",
        type: "Upcoming",
        image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
    },
    {
        id: "CNV10220",
        movie: "The Dark Knight",
        genre: "Action / Crime",
        theatre: "PVR Orion Mall",
        location: "Rajajinagar, Bengaluru",
        date: "Nov 25, 2026",
        time: "4:00 PM",
        seats: ["C5"],
        amount: 250,
        payment: "Paid",
        status: "Completed",
        type: "History",
        image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
    },
    {
        id: "CNV10210",
        movie: "Dune: Part Two",
        genre: "Adventure / Sci-Fi",
        theatre: "Cinepolis",
        location: "Royal Meenakshi Mall",
        date: "Nov 18, 2026",
        time: "8:00 PM",
        seats: ["D6", "D7"],
        amount: 520,
        payment: "Paid",
        status: "Completed",
        type: "History",
        image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg"
    }
];

const stats = [
    {
        label: "Total Bookings",
        value: "12",
        icon: <FaTicketAlt />,
        color: "text-violet-400",
        bg: "bg-violet-500/10"
    },
    {
        label: "Upcoming Movies",
        value: "02",
        icon: <FaCalendarAlt />,
        color: "text-blue-400",
        bg: "bg-blue-500/10"
    },
    {
        label: "Completed",
        value: "10",
        icon: <FaCheckCircle />,
        color: "text-emerald-400",
        bg: "bg-emerald-500/10"
    },
    {
        label: "Total Spent",
        value: "₹4,250",
        icon: <FaRupeeSign />,
        color: "text-orange-400",
        bg: "bg-orange-500/10"
    }
];

function Booking() {
    const upcomingBookings = bookings.filter(
        (booking) => booking.type === "Upcoming"
    );

    const pastBookings = bookings.filter(
        (booking) => booking.type === "History"
    );

    return (
        <div className="min-h-screen bg-[#10111a] text-white">

            <UserRoleNavbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

                {/* HEADER */}
                <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                    <div>
                        <div className="flex items-center gap-2 text-violet-400 text-xs font-bold uppercase tracking-[0.2em] mb-3">
                            <FaTicketAlt />
                            My Bookings
                        </div>

                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
                            Your Movie <span className="text-violet-400">Tickets</span>
                        </h1>

                        <p className="text-sm text-gray-400 mt-3">
                            Manage your upcoming shows and revisit your movie experiences.
                        </p>
                    </div>
                    <Link to="/explore/Movies">
                        <button className="flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 px-5 py-3 rounded-xl text-sm font-semibold transition">
                            <FaFilm />
                            Explore Movies
                        </button>
                    </Link>

                </section>

                {/* STATISTICS */}
                <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">

                    {stats.map((item) => (
                        <div
                            key={item.label}
                            className="bg-[#171923] border border-white/5 rounded-2xl p-4 sm:p-5"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className={`${item.bg} ${item.color} p-3 rounded-xl`}>
                                    {item.icon}
                                </div>
                                <FaArrowRight className="text-gray-600 text-xs" />
                            </div>

                            <h2 className="text-xl sm:text-2xl font-bold">{item.value}</h2>
                            <p className="text-xs sm:text-sm text-gray-400 mt-1">
                                {item.label}
                            </p>
                        </div>
                    ))}

                </section>

                {/* SEARCH AND FILTER */}
                <section className="bg-[#171923] border border-white/5 rounded-2xl p-4">

                    <div className="flex flex-col md:flex-row gap-3">

                        <div className="relative flex-1">
                            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                            <input
                                type="text"
                                placeholder="Search by movie name or booking ID..."
                                className="w-full bg-[#10111a] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm outline-none focus:border-violet-500"
                            />
                        </div>

                        <select className="bg-[#10111a] border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 outline-none">
                            <option>All Bookings</option>
                            <option>Confirmed</option>
                            <option>Completed</option>
                            <option>Cancelled</option>
                        </select>

                    </div>

                </section>

                {/* UPCOMING BOOKINGS */}
                <section>

                    <div className="flex items-center justify-between mb-5">
                        <div>
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <FaCalendarAlt className="text-violet-400" />
                                Upcoming Bookings
                            </h2>
                            <p className="text-xs text-gray-500 mt-1">
                                Your next movie experiences
                            </p>
                        </div>

                        <span className="bg-violet-500/10 text-violet-400 px-3 py-1.5 rounded-full text-xs">
                            {upcomingBookings.length} Bookings
                        </span>
                    </div>

                    <div className="space-y-5">

                        {upcomingBookings.map((booking) => (

                            <div
                                key={booking.id}
                                className="bg-[#171923] border border-white/5 rounded-2xl overflow-hidden hover:border-violet-500/30 transition"
                            >

                                <div className="grid grid-cols-1 md:grid-cols-[160px_1fr]">

                                    {/* MOVIE IMAGE */}
                                    <div className="relative h-52 md:h-auto">
                                        <img
                                            src={booking.image}
                                            alt={booking.movie}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:bg-gradient-to-r" />
                                    </div>

                                    {/* BOOKING DETAILS */}
                                    <div className="p-5 sm:p-6">

                                        <div className="flex flex-wrap justify-between items-start gap-3">

                                            <div>
                                                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full">
                                                    <FaCheckCircle className="inline mr-1" />
                                                    {booking.status}
                                                </span>

                                                <h3 className="text-xl font-bold mt-3">
                                                    {booking.movie}
                                                </h3>

                                                <p className="text-xs text-gray-500 mt-1">
                                                    {booking.genre}
                                                </p>
                                            </div>

                                            <div className="text-right">
                                                <p className="text-[10px] text-gray-500">Booking ID</p>
                                                <p className="text-sm font-semibold text-violet-400 mt-1">
                                                    {booking.id}
                                                </p>
                                            </div>

                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">

                                            <p className="text-sm text-gray-400 flex items-center gap-3">
                                                <FaCalendarAlt className="text-violet-400" />
                                                {booking.date}
                                            </p>

                                            <p className="text-sm text-gray-400 flex items-center gap-3">
                                                <FaClock className="text-violet-400" />
                                                {booking.time}
                                            </p>

                                            <p className="text-sm text-gray-400 flex items-center gap-3">
                                                <FaMapMarkerAlt className="text-violet-400" />
                                                {booking.theatre}
                                            </p>

                                            <p className="text-sm text-gray-400 flex items-center gap-3">
                                                <FaChair className="text-violet-400" />
                                                Seats: {booking.seats.join(", ")}
                                            </p>

                                        </div>

                                        <div className="border-t border-white/5 mt-5 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                                            <div className="flex items-center gap-5">
                                                <div>
                                                    <p className="text-[10px] text-gray-500">Total Amount</p>
                                                    <p className="font-bold mt-1">₹{booking.amount}</p>
                                                </div>

                                                <div>
                                                    <p className="text-[10px] text-gray-500">Payment</p>
                                                    <p className="text-sm text-emerald-400 mt-1">
                                                        <FaCheckCircle className="inline mr-1" />
                                                        {booking.payment}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap gap-2">
                                                <button className="flex items-center justify-center gap-2 bg-[#10111a] border border-white/10 hover:border-violet-500 px-4 py-2.5 rounded-lg text-xs transition">
                                                    <FaDownload />
                                                    Ticket
                                                </button>

                                                <button className="flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 px-4 py-2.5 rounded-lg text-xs font-semibold transition">
                                                    View Details
                                                    <FaArrowRight />
                                                </button>
                                            </div>

                                        </div>

                                    </div>
                                </div>

                            </div>

                        ))}

                    </div>

                </section>

                {/* BOOKING HISTORY */}
                <section>

                    <div className="flex items-center justify-between mb-5">
                        <div>
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <FaHistory className="text-violet-400" />
                                Booking History
                            </h2>
                            <p className="text-xs text-gray-500 mt-1">
                                Your previously watched movies
                            </p>
                        </div>
                    </div>

                    <div className="bg-[#171923] border border-white/5 rounded-2xl overflow-hidden">

                        <div className="hidden md:grid grid-cols-[2fr_1.2fr_1fr_1fr_auto] gap-4 px-5 py-4 bg-white/[0.02] text-xs text-gray-500 border-b border-white/5">
                            <span>Movie</span>
                            <span>Theatre</span>
                            <span>Show Date</span>
                            <span>Amount</span>
                            <span>Status</span>
                        </div>

                        {pastBookings.map((booking) => (

                            <div
                                key={booking.id}
                                className="grid grid-cols-1 md:grid-cols-[2fr_1.2fr_1fr_1fr_auto] gap-3 md:gap-4 items-center px-5 py-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition"
                            >

                                <div className="flex items-center gap-3">
                                    <img
                                        src={booking.image}
                                        alt={booking.movie}
                                        className="w-12 h-16 object-cover rounded-lg"
                                    />
                                    <div>
                                        <h3 className="text-sm font-semibold">{booking.movie}</h3>
                                        <p className="text-[10px] text-gray-500 mt-1">
                                            {booking.id}
                                        </p>
                                    </div>
                                </div>

                                <div className="md:block flex justify-between">
                                    <span className="md:hidden text-xs text-gray-500">Theatre</span>
                                    <p className="text-xs text-gray-400">{booking.theatre}</p>
                                </div>

                                <div className="md:block flex justify-between">
                                    <span className="md:hidden text-xs text-gray-500">Date</span>
                                    <p className="text-xs text-gray-400">{booking.date}</p>
                                </div>

                                <div className="md:block flex justify-between">
                                    <span className="md:hidden text-xs text-gray-500">Amount</span>
                                    <p className="text-sm font-semibold">₹{booking.amount}</p>
                                </div>

                                <div className="flex items-center justify-between md:justify-end gap-3">
                                    <span className="text-[10px] bg-blue-500/10 text-blue-400 px-3 py-1.5 rounded-full">
                                        {booking.status}
                                    </span>

                                    <button className="text-gray-400 hover:text-violet-400 transition">
                                        <FaDownload />
                                    </button>
                                </div>

                            </div>

                        ))}

                    </div>

                </section>

                {/* BOOKING SUPPORT */}
                <section className="bg-gradient-to-r from-violet-950/40 to-[#171923] border border-violet-500/20 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">

                    <div className="flex items-center gap-4">
                        <div className="bg-violet-500/10 p-3 rounded-xl">
                            <FaReceipt className="text-violet-400 text-xl" />
                        </div>

                        <div>
                            <h3 className="font-semibold text-sm">
                                Need help with your booking?
                            </h3>
                            <p className="text-xs text-gray-400 mt-1">
                                Get assistance with tickets, payments, or cancellations.
                            </p>
                        </div>
                    </div>

                    <button className="bg-white text-gray-900 hover:bg-gray-200 px-5 py-3 rounded-xl text-sm font-semibold transition whitespace-nowrap" onClick={() =>
                        toast.success("Contact Support – Coming Soon!", {
                            style: {
                                background: "#171923",
                                border: "1px solid #8b5cf6",
                                padding: "16px",
                                color: "#c4b5fd",
                                borderRadius: "12px",
                                fontSize: "14px",
                            },
                            iconTheme: {
                                primary: "#8b5cf6",
                                secondary: "#ffffff",
                            },
                        })
                    }>
                        Contact Support
                    </button>
                    <Toaster position="bottom-left" ></Toaster>
                </section>

            </main>

            <Footer />

        </div >
    );
}

export default Booking;
