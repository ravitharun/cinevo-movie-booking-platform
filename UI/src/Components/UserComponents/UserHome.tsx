
import { useState } from "react";
import {
    FaTicketAlt,
    FaUsers,
    FaFilm,
    FaClock,
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaArrowRight,
    FaCheckCircle,
    FaStar,
    FaPlay
} from "react-icons/fa";
import UserRoleNavbar from "./UserRoleNavbar";
import { GetCurrDate } from "./Date";
import Footer from "./Footer";
import axios from "axios";



const recentlyViewed = [
    {
        id: 1,
        name: "Interstellar",
        genre: "Sci-Fi",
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

const recentActivities = [
    {
        id: 1,
        title: "Booking Confirmed",
        description: "Your booking for Interstellar was confirmed.",
        time: "Today, 10:30 AM",
        icon: <FaCheckCircle />,
        color: "text-emerald-400"
    },
    {
        id: 2,
        title: "Group Invitation",
        description: "You were invited to a movie planning group.",
        time: "Yesterday, 6:15 PM",
        icon: <FaUsers />,
        color: "text-violet-400"
    },
    {
        id: 3,
        title: "Movie Viewed",
        description: "You explored Dune: Part Two.",
        time: "Yesterday, 3:45 PM",
        icon: <FaFilm />,
        color: "text-blue-400"
    }
];

const stats = [
    {
        title: "Total Bookings",
        value: "12",
        icon: <FaTicketAlt />,
        color: "text-violet-400",
        bg: "bg-violet-500/10"
    },
    {
        title: "Upcoming Bookings",
        value: "2",
        icon: <FaCalendarAlt />,
        color: "text-blue-400",
        bg: "bg-blue-500/10"
    },
    {
        title: "Groups Joined",
        value: "4",
        icon: <FaUsers />,
        color: "text-emerald-400",
        bg: "bg-emerald-500/10"
    },
    {
        title: "Movies Viewed",
        value: "28",
        icon: <FaFilm />,
        color: "text-orange-400",
        bg: "bg-orange-500/10"
    }
];


function UserHome() {
    const [selectedMovie, setSelectedMovie] = useState<any>(null);

    const [isFetchLoading, setisFetchLoading] = useState<boolean>(false)
    console.log(isFetchLoading + "isFetchLoadingisFetchLoadingisFetchLoading")
    const handelGetLivelocation = async () => {

        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const lat = position.coords.latitude;
                    const long = position.coords.longitude;
                    try {
                        setisFetchLoading(true)
                        const response = await axios.get(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${long}&localityLanguage=en`)

                        console.log(response);
                        if (response.status == 200) {

                            setisFetchLoading(false)
                        }
                    } catch (error) {
                        // setisFetchLoading(false)

                    }
                },
                (error) => {
                    console.error("Error getting location:", error.message);
                }
            );
        } else {
            console.log("Geolocation is not supported by this browser.");
        }
    }

    return (
        <>




            <div className="min-h-screen bg-[#10111a] text-white">
                <UserRoleNavbar />

                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

                    {/* WELCOME SECTION */}
                    <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <p className="text-sm text-gray-400 mb-2">
                                {GetCurrDate()}
                            </p>

                            <h1 className="text-2xl sm:text-3xl font-bold">
                                Welcome back, <span className="text-violet-400">Tharun!</span>
                            </h1>
                            <br />
                            <button onClick={handelGetLivelocation}>GetLiveLocation(Testing)</button>

                            <p className="text-gray-400 text-sm mt-2">
                                Your next movie experience is just around the corner.
                            </p>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-gray-400 bg-[#171923] border border-white/5 rounded-xl px-4 py-3 w-fit">
                            <FaMapMarkerAlt className="text-violet-400" />
                            Bengaluru, India
                        </div>
                    </section>

                    {/* USER STATISTICS */}
                    <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {stats.map((item) => (
                            <div
                                key={item.title}
                                className="bg-[#171923] border border-white/5 rounded-2xl p-5"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`${item.bg} ${item.color} p-3 rounded-xl`}>
                                        {item.icon}
                                    </div>
                                    <span className="text-xs text-gray-500">
                                        Your activity
                                    </span>
                                </div>

                                <h2 className="text-2xl font-bold">{item.value}</h2>
                                <p className="text-sm text-gray-400 mt-1">{item.title}</p>
                            </div>
                        ))}
                    </section>

                    {/* UPCOMING BOOKING */}
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold">Upcoming Booking</h2>
                            <button className="text-sm text-violet-400 hover:text-violet-300">
                                View all <FaArrowRight className="inline ml-1" />
                            </button>
                        </div>

                        <div className="bg-[#171923] border border-white/5 rounded-2xl overflow-hidden">
                            <div className="grid grid-cols-1 md:grid-cols-[180px_1fr_auto]">
                                <img
                                    src="https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
                                    alt="Interstellar"
                                    className="w-full h-48 md:h-full object-cover"
                                />

                                <div className="p-5 sm:p-6">
                                    <div className="flex flex-wrap items-center gap-2 mb-3">
                                        <span className="text-xs bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full">
                                            Confirmed
                                        </span>
                                        <span className="text-xs text-gray-500">
                                            Booking ID: CNV10245
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold">Interstellar</h3>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 text-sm text-gray-400">
                                        <p>
                                            <FaCalendarAlt className="inline text-violet-400 mr-2" />
                                            December 4, 2026
                                        </p>
                                        <p>
                                            <FaClock className="inline text-violet-400 mr-2" />
                                            7:30 PM
                                        </p>
                                        <p>
                                            <FaMapMarkerAlt className="inline text-violet-400 mr-2" />
                                            PVR Cinemas, Bengaluru
                                        </p>
                                        <p>
                                            <FaTicketAlt className="inline text-violet-400 mr-2" />
                                            2 Seats · A5, A6
                                        </p>
                                    </div>
                                </div>

                                <div className="p-5 flex md:flex-col justify-between md:justify-center items-center gap-3 border-t md:border-t-0 md:border-l border-white/5">
                                    <div>
                                        <p className="text-xs text-gray-500">Amount Paid</p>
                                        <p className="text-xl font-bold">₹450</p>
                                    </div>

                                    <button className="text-sm bg-violet-600 hover:bg-violet-700 px-4 py-2 rounded-lg transition">
                                        View Ticket
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* RECENTLY VIEWED */}
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h2 className="text-lg font-semibold">Recently Viewed</h2>
                                <p className="text-xs text-gray-500 mt-1">
                                    Movies you explored recently
                                </p>
                            </div>

                            <button className="text-sm text-violet-400 hover:text-violet-300">
                                Explore Movies <FaArrowRight className="inline ml-1" />
                            </button>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {recentlyViewed.map((movie) => (
                                <div
                                    key={movie.id}
                                    onClick={() => setSelectedMovie(movie)}
                                    className="group bg-[#171923] border border-white/5 rounded-xl overflow-hidden cursor-pointer hover:border-violet-500/50 transition"
                                >
                                    <div className="relative overflow-hidden">
                                        <img
                                            src={movie.image}
                                            alt={movie.name}
                                            className="w-full h-52 sm:h-64 object-cover group-hover:scale-105 transition duration-300"
                                        />

                                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                                            <div className="bg-violet-600 p-3 rounded-full">
                                                <FaPlay />
                                            </div>
                                        </div>

                                        <div className="absolute top-3 right-3 bg-black/70 px-2 py-1 rounded-md text-xs flex items-center gap-1">
                                            <FaStar className="text-yellow-400" />
                                            {movie.rating}
                                        </div>
                                    </div>

                                    <div className="p-3">
                                        <h3 className="font-semibold text-sm truncate">
                                            {movie.name}
                                        </h3>
                                        <p className="text-xs text-gray-500 mt-1">
                                            {movie.genre}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* RECENT ACTIVITY */}
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h2 className="text-lg font-semibold">Recent Activity</h2>
                                <p className="text-xs text-gray-500 mt-1">
                                    Your latest activity on Cinevo
                                </p>
                            </div>

                            <button className="text-sm text-violet-400 hover:text-violet-300">
                                View all <FaArrowRight className="inline ml-1" />
                            </button>
                        </div>

                        <div className="bg-[#171923] border border-white/5 rounded-2xl divide-y divide-white/5">
                            {recentActivities.map((activity) => (
                                <div
                                    key={activity.id}
                                    className="flex items-start gap-4 p-4 sm:p-5"
                                >
                                    <div className={`p-3 rounded-xl bg-white/5 ${activity.color}`}>
                                        {activity.icon}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-sm font-semibold">
                                            {activity.title}
                                        </h3>
                                        <p className="text-sm text-gray-400 mt-1">
                                            {activity.description}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-2">
                                            {activity.time}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                </main>

                {/* MOVIE QUICK VIEW */}
                {selectedMovie && (
                    <div
                        className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
                        onClick={() => setSelectedMovie(null)}
                    >
                        <div
                            className="bg-[#171923] border border-white/10 rounded-2xl overflow-hidden max-w-sm w-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={selectedMovie.image}
                                alt={selectedMovie.name}
                                className="w-full h-80 object-cover"
                            />

                            <div className="p-5">
                                <h2 className="text-xl font-bold">{selectedMovie.name}</h2>
                                <p className="text-sm text-gray-400 mt-2">
                                    {selectedMovie.genre}
                                </p>
                                <p className="text-sm text-yellow-400 mt-2">
                                    <FaStar className="inline mr-1" />
                                    {selectedMovie.rating}
                                </p>

                                <button
                                    onClick={() => setSelectedMovie(null)}
                                    className="w-full mt-5 bg-violet-600 hover:bg-violet-700 py-2.5 rounded-lg"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}
                <Footer></Footer>
            </div>
        </>




    );
}

export default UserHome;
