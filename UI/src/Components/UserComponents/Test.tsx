import { useState, useEffect } from "react";

const movies = [
    { id: 1, name: "Interstellar", genre: "Sci-Fi", rating: "8.7", language: "English", duration: "2h 49m", image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", status: "Now Showing" },
    { id: 2, name: "Inception", genre: "Thriller", rating: "8.8", language: "English", duration: "2h 28m", image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg", status: "Now Showing" },
    { id: 3, name: "The Dark Knight", genre: "Action", rating: "9.0", language: "English", duration: "2h 32m", image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg", status: "Now Showing" },
    { id: 4, name: "Dune: Part Two", genre: "Sci-Fi", rating: "8.5", language: "English", duration: "2h 46m", image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg", status: "Now Showing" },
    { id: 5, name: "Avengers: Endgame", genre: "Action", rating: "8.4", language: "English", duration: "3h 1m", image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg", status: "Now Showing" },
    { id: 6, name: "Joker", genre: "Drama", rating: "8.4", language: "English", duration: "2h 2m", image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg", status: "Coming Soon" }
];

// const theatres = [
//     { name: "PVR Nexus", area: "Koramangala", distance: "3.2 km", rating: "4.5", facilities: "Parking · Food · Dolby Atmos" },
//     { name: "INOX Forum Mall", area: "Koramangala", distance: "4.1 km", rating: "4.3", facilities: "Parking · Food · Recliner" },
//     { name: "PVR Vega City", area: "Bannerghatta Road", distance: "6.5 km", rating: "4.6", facilities: "Parking · IMAX · Food" },
//     { name: "Cinepolis", area: "Electronic City", distance: "2.8 km", rating: "4.2", facilities: "Parking · Food · 3D" }
// ];

const navItems = [
    { id: "home", label: "Home", icon: "⌂" },
    { id: "movies", label: "Movies", icon: "▣" },
    { id: "theatres", label: "Theatres", icon: "▤" },
    { id: "groups", label: "Group Booking", icon: "♧" },
    { id: "bookings", label: "My Bookings", icon: "▧" },
    { id: "profile", label: "Profile", icon: "◎" }
];

function Test() {
    const [active, setActive] = useState("home");
    const [mobileOpen, setMobileOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("Bengaluru");
    const [___, setSelectedMovie] = useState(movies[0]);
    const [____, setSelectedSeats]: any[] = useState([]);
    // const [selectedShow, setSelectedShow] = useState("07:30 PM");
    // const [selectedDate, setSelectedDate] = useState("Today");
    const [filter, setFilter] = useState("All");
    // const [groupCreated, setGroupCreated] = useState(false);
    // const [vote, setVote]: any = useState({});
    // const [joined, setJoined] = useState(false);
    const [timer, setTimer] = useState(300);
    const [locked, setLocked] = useState(false);
    const [notification, setNotification] = useState("");

    const showMessage = (message: any) => {
        setNotification(message);
        setTimeout(() => setNotification(""), 2500);
    };

    useEffect(() => {
        if (!locked || timer <= 0) return;

        const interval = setInterval(() => {
            setTimer((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [locked, timer]);

    useEffect(() => {
        if (timer === 0 && locked) {
            setLocked(false);
            setSelectedSeats([]);
            showMessage("Your temporary seat lock has expired!");
        }
    }, [timer, locked]);

    // const formatTime = (seconds: any) =>
    //     `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${(seconds % 60)
    //         .toString()
    //         .padStart(2, "0")}`;

    const goTo = (page: any) => {

        setActive(page);
        setSearch("");
        setMobileOpen(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const goToBooking = (movie: any) => {
        setSelectedMovie(movie);
        setSelectedSeats([]);
        setLocked(false);
        setTimer(300);
        goTo("booking");
    };

    // const toggleSeat = (seat: any) => {
    //     if (locked) {
    //         showMessage("Seats are temporarily locked!");
    //         return;
    //     }

    //     const unavailable = ["A3", "B4", "C5", "D2", "E6"];

    //     if (unavailable.includes(seat)) return;

    //     setSelectedSeats((prev: any) =>
    //         prev.includes(seat)
    //             ? prev.filter((item: any) => item !== seat)
    //             : prev.length < 6
    //                 ? [...prev, seat]
    //                 : prev
    //     );
    // };

    // const lockSeats = () => {
    //     if (!selectedSeats.length) {
    //         showMessage("Please select seats first");
    //         return;
    //     }

    //     setLocked(true);
    //     setTimer(300);
    //     showMessage("Seats locked for 5 minutes!");
    // };

    const filteredMovies = movies.filter(
        (movie) =>
            movie.name.toLowerCase().includes(search.toLowerCase()) &&
            (filter === "All" || movie.genre === filter)
    );

    // const Card = ({ children, className = "" }: any) => (
    //     <div
    //         className={`bg-[#171923] border border-white/[0.07] rounded-2xl ${className}`}
    //     >
    //         {children}
    //     </div>
    // );

    // const Button = ({
    //     children,
    //     onClick,
    //     secondary = false,
    //     className = "",
    // }: any) => (
    //     <button
    //         onClick={onClick}
    //         className={`px-5 py-3 rounded-xl font-semibold text-sm transition active:scale-[0.98] ${secondary
    //             ? "bg-white/5 border border-white/10 text-gray-200 hover:bg-white/10"
    //             : "bg-violet-600 text-white hover:bg-violet-500"
    //             } ${className}`}
    //     >
    //         {children}
    //     </button>
    // );
    // 
    const Heading = ({ title, subtitle }: any) => (
        <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">{title}</h2>
            {subtitle && (
                <p className="text-gray-500 mt-2 text-sm">{subtitle}</p>
            )}
        </div>
    );

    const MovieCard = ({ movie }: any) => (
        <div className="group min-w-0">
            <div className="relative overflow-hidden rounded-xl aspect-[2/3] bg-[#252535]">
                <img
                    src={movie.image}
                    alt={movie.name}
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute top-2 right-2 bg-black/80 rounded-lg px-2 py-1 text-xs text-yellow-400">
                    ★ {movie.rating}
                </div>

                <button
                    onClick={() => goToBooking(movie)}
                    className="absolute inset-x-2 bottom-3 py-2.5 rounded-lg bg-violet-600 text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition"
                >
                    Book Tickets
                </button>
            </div>

            <h3 className="font-semibold text-white mt-3 text-sm truncate">
                {movie.name}
            </h3>

            <p className="text-xs text-gray-500 mt-1">
                {movie.genre} · {movie.language}
            </p>

            <button
                onClick={() => goToBooking(movie)}
                className="mt-2 text-violet-400 text-xs font-semibold sm:hidden"
            >
                Book Tickets →
            </button>
        </div>
    );

    const MovieGrid = ({ items }: any) => (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
            {items.map((movie: any) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    );

    const Header = () => (
        <header className="sticky top-0 z-50 bg-[#10111a]/95 backdrop-blur-xl border-b border-white/[0.07]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
                <button
                    onClick={() => goTo("home")}
                    className="flex items-center gap-2"
                >
                    <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center text-white font-black text-xl">
                        C
                    </div>

                    <span className="text-lg sm:text-xl font-black text-white tracking-wider">
                        CINE<span className="text-violet-400">VO</span>
                    </span>
                </button>

                <nav className="hidden lg:flex items-center gap-1">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => goTo(item.id)}
                            className={`px-3 py-2 rounded-lg text-sm font-medium transition ${active === item.id
                                ? "text-violet-400 bg-violet-500/10"
                                : "text-gray-400 hover:text-white"
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="hidden sm:block bg-[#20212c] text-gray-200 text-xs sm:text-sm rounded-lg px-2 py-2 border border-white/10 outline-none max-w-[125px]"
                    >
                        <option>Bengaluru</option>
                        <option>Hyderabad</option>
                        <option>Chennai</option>
                        <option>Mumbai</option>
                        <option>Delhi</option>
                    </select>

                    <button
                        onClick={() => goTo("profile")}
                        aria-label="Open profile"
                        className="w-10 h-10 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30 font-bold"
                    >
                        U
                    </button>

                    <button
                        onClick={() => setMobileOpen(true)}
                        aria-label="Open navigation menu"
                        aria-expanded={mobileOpen}
                        className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white"
                    >
                        <span className="text-xl">☰</span>
                    </button>
                </div>
            </div>
        </header>
    );

    const MobileDrawer = () => (
        <>
            <div
                onClick={() => setMobileOpen(false)}
                className={`lg:hidden fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
            />

            <aside
                className={`lg:hidden fixed top-0 right-0 z-[70] h-full w-[82%] max-w-xs bg-[#12131c] border-l border-white/10 p-5 flex flex-col transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex items-center justify-between mb-7">
                    <span className="text-xl font-black text-white tracking-wider">
                        CINE<span className="text-violet-400">VO</span>
                    </span>

                    <button
                        onClick={() => setMobileOpen(false)}
                        aria-label="Close navigation menu"
                        className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white"
                    >
                        ✕
                    </button>
                </div>

                <nav className="flex flex-col gap-2">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => goTo(item.id)}
                            className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-left text-sm font-semibold transition ${active === item.id
                                ? "bg-violet-600 text-white"
                                : "bg-white/5 text-gray-300 hover:bg-white/10"
                                }`}
                        >
                            <span className="text-lg">{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="mt-auto pt-5 border-t border-white/10">
                    <p className="text-xs text-gray-500 mb-2">Select City</p>

                    <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full bg-[#20212c] text-gray-200 text-sm rounded-xl px-4 py-3 border border-white/10 outline-none"
                    >
                        <option>Bengaluru</option>
                        <option>Hyderabad</option>
                        <option>Chennai</option>
                        <option>Mumbai</option>
                        <option>Delhi</option>
                    </select>
                </div>
            </aside>
        </>
    );

    // const Home = () => (
    //     <>
    //         <section className="relative rounded-3xl overflow-hidden min-h-[380px] sm:min-h-[440px] flex items-center">
    //             <img
    //                 src={selectedMovie.image}
    //                 alt="Featured movie"
    //                 className="absolute inset-0 w-full h-full object-cover"
    //             />

    //             <div className="absolute inset-0 bg-gradient-to-r from-[#10111a] via-[#10111a]/90 to-transparent" />
    //             <div className="absolute inset-0 bg-gradient-to-t from-[#10111a] via-transparent to-transparent" />

    //             <div className="relative z-10 px-5 sm:px-12 py-12 max-w-xl">
    //                 <span className="text-violet-300 uppercase tracking-[0.25em] text-xs font-bold">
    //                     Experience cinema differently
    //                 </span>

    //                 <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mt-4 leading-tight">
    //                     Your next movie starts here.
    //                 </h1>

    //                 <p className="text-gray-300 mt-4 text-sm sm:text-base">
    //                     Discover movies, find nearby theatres and enjoy unforgettable movie
    //                     experiences.
    //                 </p>

    //                 <div className="flex flex-wrap gap-3 mt-7">
    //                     <Button onClick={() => goToBooking(selectedMovie)}>
    //                         Book Tickets →
    //                     </Button>

    //                     <Button secondary onClick={() => goTo("groups")}>
    //                         Plan with Friends ♧
    //                     </Button>
    //                 </div>
    //             </div>
    //         </section>

    //         <div className="mt-8">
    //             <Card className="p-3 sm:p-4 flex flex-col sm:flex-row gap-3">
    //                 <div className="flex-1 flex items-center gap-3 bg-[#22232e] px-4 py-3 rounded-xl">
    //                     <span>⌕</span>

    //                     <input
    //                         value={search}
    //                         onChange={(e) => {
    //                             setSearch(e.target.value);
    //                             // setActive("movies");
    //                         }}
    //                         placeholder="Search movies, genres..."
    //                         className="bg-transparent text-white outline-none w-full text-sm"
    //                     />
    //                 </div>

    //                 <Button onClick={() => goTo("movies")}>Search Movies</Button>
    //             </Card>
    //         </div>

    //         <section className="mt-10">
    //             <div className="flex justify-between items-center mb-5">
    //                 <div>
    //                     <h2 className="text-xl font-bold text-white">Now Showing</h2>
    //                     <p className="text-gray-500 text-xs mt-1">
    //                         Movies playing near you
    //                     </p>
    //                 </div>

    //                 <button
    //                     onClick={() => goTo("movies")}
    //                     className="text-violet-400 text-sm"
    //                 >
    //                     View all →
    //                 </button>
    //             </div>

    //             <MovieGrid items={movies.slice(0, 5)} />
    //         </section>

    //         <section className="mt-12 grid md:grid-cols-2 gap-4">
    //             <Card className="p-6 bg-gradient-to-br from-violet-900/50 to-[#171923]">
    //                 <div className="text-3xl mb-4">♧</div>

    //                 <h3 className="text-xl font-bold text-white">
    //                     Movie night with friends?
    //                 </h3>

    //                 <p className="text-gray-400 text-sm mt-2">
    //                     Create a group, vote for movies and decide your next movie outing
    //                     together.
    //                 </p>

    //                 <Button className="mt-5" onClick={() => goTo("groups")}>
    //                     Create a Group →
    //                 </Button>
    //             </Card>

    //             <Card className="p-6 bg-gradient-to-br from-blue-900/40 to-[#171923]">
    //                 <div className="text-3xl mb-4">◉</div>

    //                 <h3 className="text-xl font-bold text-white">
    //                     Find your nearest theatre
    //                 </h3>

    //                 <p className="text-gray-400 text-sm mt-2">
    //                     Explore nearby cinemas, showtimes and available facilities.
    //                 </p>

    //                 <Button className="mt-5" onClick={() => goTo("theatres")}>
    //                     Explore Theatres →
    //                 </Button>
    //             </Card>
    //         </section>
    //     </>
    // );

    const Movies = () => (
        <>
            <Heading
                title="Explore Movies test"
                subtitle="Find your next cinematic experience."
            />

            <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search movie..."
                    className="flex-1 bg-[#171923] border border-white/10 rounded-xl px-4 py-3 text-white outline-none"
                />

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="bg-[#171923] border border-white/10 rounded-xl px-4 py-3 text-gray-200"
                >
                    {["All", "Action", "Sci-Fi", "Thriller", "Drama"].map((genre) => (
                        <option key={genre}>{genre}</option>
                    ))}
                </select>
            </div>

            <MovieGrid items={filteredMovies} />

            {filteredMovies.length === 0 && (
                <p className="text-gray-400 text-center py-12">No movies found.</p>
            )}
        </>
    );

    // const Theatres = () => (
    //     <>
    //         <Heading
    //             title="Theatres Near You"
    //             subtitle={`Discover cinemas around ${location}.`}
    //         />

    //         <Card className="p-4 mb-5 flex flex-col sm:flex-row justify-between gap-3">
    //             <div>
    //                 <p className="text-white font-semibold">⌖ Your location</p>
    //                 <p className="text-gray-500 text-sm mt-1">{location}, India</p>
    //             </div>

    //             <Button
    //                 secondary
    //                 onClick={() =>
    //                     showMessage(
    //                         "Location detection is a prototype. Select a city from the menu."
    //                     )
    //                 }
    //             >
    //                 Detect My Location
    //             </Button>
    //         </Card>

    //         <div className="grid sm:grid-cols-2 gap-4">
    //             {theatres.map((theatre, index) => (
    //                 <Card key={theatre.name} className="p-5">
    //                     <div className="flex justify-between gap-3">
    //                         <div>
    //                             <h3 className="text-white font-bold text-lg">
    //                                 {theatre.name}
    //                             </h3>
    //                             <p className="text-gray-400 text-sm mt-1">{theatre.area}</p>
    //                         </div>

    //                         <span className="text-yellow-400 text-sm">
    //                             ★ {theatre.rating}
    //                         </span>
    //                     </div>

    //                     <div className="mt-4 flex gap-2 text-xs text-gray-400 flex-wrap">
    //                         <span>⌖ {theatre.distance}</span>
    //                         <span>·</span>
    //                         <span>{theatre.facilities}</span>
    //                     </div>

    //                     <div className="flex gap-2 mt-5">
    //                         <Button
    //                             onClick={() => {
    //                                 setSelectedMovie(movies[index]);
    //                                 goTo("shows");
    //                             }}
    //                         >
    //                             View Shows
    //                         </Button>

    //                         <Button
    //                             secondary
    //                             onClick={() => showMessage("Theatre details opened in prototype.")}
    //                         >
    //                             Details
    //                         </Button>
    //                     </div>
    //                 </Card>
    //             ))}
    //         </div>
    //     </>
    // );

    // const Shows = () => (
    //     <>
    //         <Heading
    //             title="Select Your Show"
    //             subtitle={`${selectedMovie.name} · Choose your preferred showtime.`}
    //         />

    //         <Card className="p-4 mb-5 flex gap-4 items-center">
    //             <img
    //                 src={selectedMovie.image}
    //                 alt={selectedMovie.name}
    //                 className="w-20 h-28 object-cover rounded-lg"
    //             />

    //             <div>
    //                 <h3 className="text-white font-bold">{selectedMovie.name}</h3>
    //                 <p className="text-gray-400 text-sm mt-1">
    //                     {selectedMovie.language} · {selectedMovie.duration}
    //                 </p>
    //                 <p className="text-yellow-400 text-sm mt-2">
    //                     ★ {selectedMovie.rating}
    //                 </p>
    //             </div>
    //         </Card>

    //         <div className="flex gap-2 overflow-x-auto pb-3 mb-5">
    //             {["Today", "Tomorrow", "Friday", "Saturday"].map((day) => (
    //                 <button
    //                     key={day}
    //                     onClick={() => setSelectedDate(day)}
    //                     className={`shrink-0 px-5 py-3 rounded-xl text-sm ${selectedDate === day
    //                         ? "bg-violet-600 text-white"
    //                         : "bg-[#171923] text-gray-400"
    //                         }`}
    //                 >
    //                     {day}
    //                 </button>
    //             ))}
    //         </div>

    //         <div className="space-y-4">
    //             {theatres.map((theatre) => (
    //                 <Card key={theatre.name} className="p-5">
    //                     <h3 className="font-bold text-white">{theatre.name}</h3>
    //                     <p className="text-xs text-gray-500 mt-1">
    //                         {theatre.area} · {theatre.distance}
    //                     </p>

    //                     <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
    //                         {["10:30 AM", "02:00 PM", "07:30 PM", "10:00 PM"].map((time) => (
    //                             <button
    //                                 key={time}
    //                                 onClick={() => {
    //                                     setSelectedShow(time);
    //                                     goTo("booking");
    //                                 }}
    //                                 className={`px-4 py-3 rounded-xl text-xs border ${selectedShow === time
    //                                     ? "border-violet-500 text-violet-300"
    //                                     : "border-white/10 text-gray-300"
    //                                     }`}
    //                             >
    //                                 {time}
    //                                 <br />
    //                                 <span className="text-green-400">₹180</span>
    //                             </button>
    //                         ))}
    //                     </div>
    //                 </Card>
    //             ))}
    //         </div>
    //     </>
    // );

    // const Booking = () => {
    //     const rows = ["A", "B", "C", "D", "E"];
    //     const unavailable = ["A3", "B4", "C5", "D2", "E6"];

    //     return (
    //         <>
    //             <Heading
    //                 title="Select Your Seats"
    //                 subtitle={`${selectedMovie.name} · ${selectedDate} · ${selectedShow}`}
    //             />

    //             <Card className="p-4 sm:p-7 overflow-x-auto">
    //                 <div className="text-center mb-8">
    //                     <p className="text-gray-400 text-xs tracking-[0.4em] mb-3">
    //                         SCREEN THIS WAY
    //                     </p>

    //                     <div className="h-1.5 w-4/5 mx-auto bg-gradient-to-r from-transparent via-violet-400 to-transparent rounded-full shadow-[0_0_20px_#8b5cf6]" />
    //                 </div>

    //                 <div className="space-y-3 min-w-[340px] max-w-md mx-auto">
    //                     {rows.map((row) => (
    //                         <div
    //                             key={row}
    //                             className="flex justify-center gap-2 sm:gap-3 items-center"
    //                         >
    //                             <span className="text-gray-500 text-xs w-4">{row}</span>

    //                             {Array.from({ length: 8 }, (_, index) => {
    //                                 const seat = `${row}${index + 1}`;
    //                                 const isUnavailable: any = unavailable.includes(seat);
    //                                 const isSelected: any = selectedSeats.includes(Number(seat));

    //                                 return (
    //                                     <button
    //                                         key={seat}
    //                                         disabled={isUnavailable}
    //                                         onClick={() => toggleSeat(seat)}
    //                                         className={`w-8 h-8 sm:w-9 sm:h-9 rounded-t-lg rounded-b-sm text-[9px] sm:text-xs transition ${isUnavailable
    //                                             ? "bg-gray-700 text-gray-500 cursor-not-allowed"
    //                                             : isSelected
    //                                                 ? "bg-violet-500 text-white"
    //                                                 : "bg-emerald-900/70 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600"
    //                                             }`}
    //                                     >
    //                                         {index + 1}
    //                                     </button>
    //                                 );
    //                             })}

    //                             <span className="text-gray-500 text-xs w-4">{row}</span>
    //                         </div>
    //                     ))}
    //                 </div>

    //                 <div className="flex justify-center flex-wrap gap-4 mt-8 text-xs text-gray-400">
    //                     <span>🟩 Available</span>
    //                     <span>🟪 Selected</span>
    //                     <span>⬛ Booked</span>
    //                     <span>🟨 Locked</span>
    //                 </div>
    //             </Card>

    //             <Card className="mt-5 p-5">
    //                 <div className="flex flex-wrap justify-between gap-3">
    //                     <div>
    //                         <p className="text-gray-400 text-xs">Selected Seats</p>
    //                         <p className="text-white font-bold mt-1">
    //                             {selectedSeats.join(", ") || "None"}
    //                         </p>
    //                     </div>

    //                     <div>
    //                         <p className="text-gray-400 text-xs">Total Amount</p>
    //                         <p className="text-white font-bold mt-1">
    //                             ₹{selectedSeats.length * 180}
    //                         </p>
    //                     </div>
    //                 </div>

    //                 {locked && (
    //                     <div className="mt-5 p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl flex justify-between items-center">
    //                         <span className="text-amber-300 text-sm">
    //                             Seats temporarily locked
    //                         </span>

    //                         <span className="text-amber-300 text-xl font-bold">
    //                             {formatTime(timer)}
    //                         </span>
    //                     </div>
    //                 )}

    //                 <div className="flex flex-col sm:flex-row gap-3 mt-5">
    //                     {!locked ? (
    //                         <Button onClick={lockSeats} className="flex-1">
    //                             Lock Selected Seats
    //                         </Button>
    //                     ) : (
    //                         <Button
    //                             secondary
    //                             className="flex-1"
    //                             onClick={() => {
    //                                 setLocked(false);
    //                                 setSelectedSeats([]);
    //                                 setTimer(300);
    //                                 showMessage("Seats released");
    //                             }}
    //                         >
    //                             Release Seats
    //                         </Button>
    //                     )}

    //                     <Button secondary onClick={() => goTo("movies")}>
    //                         Cancel
    //                     </Button>
    //                 </div>

    //                 {locked && (
    //                     <Button
    //                         className="w-full mt-3"
    //                         onClick={() => {
    //                             setLocked(false);
    //                             goTo("checkout");
    //                         }}
    //                     >
    //                         Continue to Payment →
    //                     </Button>
    //                 )}
    //             </Card>
    //         </>
    //     );
    // };

    // const Groups = () => (
    //     <>
    //         <Heading
    //             title="Movie Night, Together."
    //             subtitle="Create a group, invite your friends and decide your next movie together."
    //         />

    //         <div className="grid md:grid-cols-2 gap-4 mb-6">
    //             <Card className="p-6">
    //                 <div className="text-3xl mb-3">♧</div>

    //                 <h3 className="text-white font-bold text-xl">
    //                     Create a Movie Group
    //                 </h3>

    //                 <p className="text-gray-400 text-sm mt-2">
    //                     Start planning your next movie outing.
    //                 </p>

    //                 <Button
    //                     className="mt-5 w-full"
    //                     onClick={() => setGroupCreated(true)}
    //                 >
    //                     + Create Group
    //                 </Button>
    //             </Card>

    //             <Card className="p-6">
    //                 <div className="text-3xl mb-3">↗</div>

    //                 <h3 className="text-white font-bold text-xl">Join a Group</h3>

    //                 <p className="text-gray-400 text-sm mt-2">
    //                     Have an invitation code? Join your friends.
    //                 </p>

    //                 <input
    //                     placeholder="Enter invitation code"
    //                     className="mt-4 w-full bg-[#22232e] rounded-xl p-3 text-white outline-none"
    //                 />

    //                 <Button
    //                     className="mt-3 w-full"
    //                     onClick={() => {
    //                         setJoined(true);
    //                         showMessage("You joined the demo group!");
    //                     }}
    //                 >
    //                     Join Group
    //                 </Button>
    //             </Card>
    //         </div>

    //         {groupCreated && (
    //             <Card className="p-5 mb-6 border-violet-500/30">
    //                 <span className="text-violet-400 text-xs font-bold">
    //                     GROUP CREATED
    //                 </span>

    //                 <h3 className="text-white font-bold text-lg mt-2">
    //                     Friday Movie Night
    //                 </h3>

    //                 <p className="text-gray-400 text-sm mt-1">
    //                     Invitation code:{" "}
    //                     <b className="text-violet-300">CINEVO2026</b>
    //                 </p>

    //                 <Button
    //                     secondary
    //                     className="mt-3"
    //                     onClick={() => showMessage("Invitation code copied (demo).")}
    //                 >
    //                     Copy Invite Code
    //                 </Button>
    //             </Card>
    //         )}

    //         {(groupCreated || joined) && (
    //             <>
    //                 <Heading
    //                     title="Group Voting"
    //                     subtitle="Vote for your preferred movie. The group will decide together."
    //                 />

    //                 <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
    //                     {movies.slice(0, 3).map((movie: any) => (
    //                         <Card key={movie.id} className="p-3">
    //                             <img
    //                                 src={movie.image}
    //                                 alt={movie.name}
    //                                 className="w-full aspect-[3/4] object-cover rounded-xl"
    //                             />

    //                             <h4 className="text-white font-semibold mt-3 text-sm">
    //                                 {movie.name}
    //                             </h4>

    //                             <p className="text-gray-500 text-xs mt-1">
    //                                 Votes: {vote[movie.id] || 0}
    //                             </p>

    //                             <Button
    //                                 className="w-full mt-3"
    //                                 onClick={() =>
    //                                     setVote((prev: any) => ({
    //                                         ...prev,
    //                                         [movie.id]: (prev[movie.id] || 0) + 1
    //                                     }))
    //                                 }
    //                             >
    //                                 Vote
    //                             </Button>
    //                         </Card>
    //                     ))}
    //                 </div>

    //                 <Card className="p-5 mt-5">
    //                     <h3 className="text-white font-bold">
    //                         Next: Choose Theatre & Showtime
    //                     </h3>

    //                     <p className="text-gray-400 text-sm mt-2">
    //                         Once voting is complete, your group can vote on theatres and
    //                         showtimes.
    //                     </p>

    //                     <Button className="mt-4" onClick={() => goTo("theatres")}>
    //                         Explore Theatres
    //                     </Button>
    //                 </Card>
    //             </>
    //         )}
    //     </>
    // );

    // const Bookings = () => (
    //     <>
    //         <Heading
    //             title="My Bookings"
    //             subtitle="Your movie tickets and booking history."
    //         />

    //         <Card className="p-5 flex flex-col sm:flex-row gap-4">
    //             <img
    //                 src={movies[0].image}
    //                 alt="Interstellar"
    //                 className="w-full sm:w-28 h-36 object-cover rounded-xl"
    //             />

    //             <div className="flex-1">
    //                 <div className="flex justify-between gap-2">
    //                     <h3 className="text-white font-bold text-lg">Interstellar</h3>
    //                     <span className="text-green-400 text-xs">● Confirmed</span>
    //                 </div>

    //                 <p className="text-gray-400 text-sm mt-2">
    //                     PVR Nexus · Koramangala
    //                 </p>
    //                 <p className="text-gray-400 text-sm mt-1">Today · 07:30 PM</p>
    //                 <p className="text-gray-400 text-sm mt-1">Seats: A1, A2</p>
    //                 <p className="text-violet-300 text-sm font-semibold mt-3">
    //                     Booking ID: CNV2026001
    //                 </p>

    //                 <Button
    //                     className="mt-4"
    //                     onClick={() => showMessage("Demo ticket opened!")}
    //                 >
    //                     View Ticket
    //                 </Button>
    //             </div>
    //         </Card>

    //         <div className="mt-6">
    //             <Heading title="Previous Bookings" />
    //         </div>

    //         <Card className="p-5 flex justify-between">
    //             <div>
    //                 <p className="text-white font-semibold">Inception</p>
    //                 <p className="text-gray-500 text-xs mt-1">
    //                     Last month · 2 Tickets
    //                 </p>
    //             </div>

    //             <span className="text-gray-400 text-xs">Completed</span>
    //         </Card>
    //     </>
    // );

    // const Profile = () => (
    //     <>
    //         <Heading
    //             title="My Profile"
    //             subtitle="Manage your Cinevo account."
    //         />

    //         <Card className="p-6 flex items-center gap-4">
    //             <div className="w-16 h-16 rounded-full bg-violet-600 flex items-center justify-center text-2xl text-white font-bold">
    //                 U
    //             </div>

    //             <div>
    //                 <h3 className="text-white font-bold text-lg">User Name</h3>
    //                 <p className="text-gray-400 text-sm">user@example.com</p>
    //                 <p className="text-violet-300 text-xs mt-1">Cinevo Member</p>
    //             </div>
    //         </Card>

    //         <div className="grid sm:grid-cols-2 gap-4 mt-5">
    //             {[
    //                 ["♙", "Personal Information"],
    //                 ["▧", "My Bookings"],
    //                 ["♡", "My Watchlist"],
    //                 ["♧", "My Groups"],
    //                 ["⚙", "Account Settings"],
    //                 ["♧", "Help & Support"]
    //             ].map(([icon, label]) => (
    //                 <button
    //                     key={label}
    //                     onClick={() =>
    //                         label === "My Bookings"
    //                             ? goTo("bookings")
    //                             : showMessage(`${label} page coming soon`)
    //                     }
    //                     className="text-left bg-[#171923] border border-white/[0.07] rounded-xl p-5 text-gray-200 hover:border-violet-500/40"
    //                 >
    //                     <span className="text-violet-400 mr-3">{icon}</span>
    //                     {label}
    //                     <span className="float-right text-gray-500">→</span>
    //                 </button>
    //             ))}
    //         </div>

    //         <Button
    //             secondary
    //             className="mt-6"
    //             onClick={() => showMessage("Logged out (demo).")}
    //         >
    //             Log Out
    //         </Button>
    //     </>
    // );

    // const Checkout = () => (
    //     <>
    //         <Heading
    //             title="Booking Summary"
    //             subtitle="Review your booking before payment."
    //         />

    //         <Card className="p-5">
    //             <div className="flex gap-4">
    //                 <img
    //                     src={selectedMovie.image}
    //                     alt={selectedMovie.name}
    //                     className="w-24 h-32 object-cover rounded-xl"
    //                 />

    //                 <div>
    //                     <h3 className="text-white font-bold">{selectedMovie.name}</h3>
    //                     <p className="text-gray-400 text-sm mt-2">PVR Nexus</p>
    //                     <p className="text-gray-400 text-sm mt-1">
    //                         {selectedDate} · {selectedShow}
    //                     </p>
    //                     <p className="text-violet-300 text-sm mt-2">
    //                         Seats: {selectedSeats.join(", ") || "None"}
    //                     </p>
    //                 </div>
    //             </div>

    //             <div className="border-t border-white/10 mt-5 pt-4 space-y-3 text-sm">
    //                 <div className="flex justify-between text-gray-400">
    //                     <span>Tickets</span>
    //                     <span>₹{selectedSeats.length * 180}</span>
    //                 </div>

    //                 <div className="flex justify-between text-gray-400">
    //                     <span>Convenience fee</span>
    //                     <span>₹30</span>
    //                 </div>

    //                 <div className="flex justify-between text-white font-bold text-lg">
    //                     <span>Total</span>
    //                     <span>₹{selectedSeats.length * 180 + 30}</span>
    //                 </div>
    //             </div>

    //             <Button
    //                 className="w-full mt-6"
    //                 onClick={() => {
    //                     setLocked(false);
    //                     goTo("bookings");
    //                     showMessage("Demo booking confirmed!");
    //                 }}
    //             >
    //                 Pay & Confirm (Demo)
    //             </Button>
    //         </Card>
    //     </>
    // );

    // const content: any = {
    //     home: <Home />,
    //     movies: <Movies />,
    //     theatres: <Theatres />,
    //     shows: <Shows />,
    //     groups: <Groups />,
    //     booking: <Booking />,
    //     checkout: <Checkout />,
    //     bookings: <Bookings />,
    //     profile: <Profile />
    // };
    // page logic rendering.
    console.log(active)

    return (
        <>
            <div className="min-h-screen bg-[#10111a] text-white">
                <Header />
                <MobileDrawer />
                <main className="max-w-7xl mx-auto px-4 sm:px-6 py-7 sm:py-10 min-h-[80vh]">
                    <Movies />,
                </main>


                <footer className="border-t border-white/[0.07] py-8 px-5 text-center">
                    <h2 className="font-black text-xl tracking-wider">
                        CINE<span className="text-violet-400">VO</span>
                    </h2>

                    <p className="text-gray-500 text-xs mt-2">
                        Discover. Connect. Experience Cinema.
                    </p>

                    <p className="text-gray-600 text-xs mt-4">
                        © 2026 Cinevo · UI Prototype
                    </p>
                </footer>

                {notification && (
                    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[80] max-w-[92vw] bg-violet-600 text-white px-5 py-3 rounded-xl shadow-xl text-sm font-medium text-center">
                        {notification}
                    </div>
                )}
            </div>
        </>
    );
}

export default Test;