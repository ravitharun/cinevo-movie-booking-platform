
import {
    FaSearch,
    FaStar,
    FaClock,
    FaTicketAlt,
    FaSlidersH,
    FaFire,
    FaCalendarAlt,
    FaFilm,
} from 'react-icons/fa';
import UserRoleNavbar from '../../Components/UserComponents/UserRoleNavbar';
import Footer from '../../Components/UserComponents/Footer';

function UserMovies() {
    const genres = ['All', 'Action', 'Sci-Fi', 'Thriller', 'Drama'];

    const movies = [
        {
            id: 1,
            name: 'Interstellar',
            genre: 'Sci-Fi',
            language: 'English',
            duration: '2h 49m',
            rating: '8.7',
            status: 'Now Showing',
            image: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
        },
        {
            id: 2,
            name: 'Inception',
            genre: 'Thriller',
            language: 'English',
            duration: '2h 28m',
            rating: '8.8',
            status: 'Now Showing',
            image: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
        },
        {
            id: 3,
            name: 'The Dark Knight',
            genre: 'Action',
            language: 'English',
            duration: '2h 32m',
            rating: '9.0',
            status: 'Now Showing',
            image: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
        },
        {
            id: 4,
            name: 'Dune: Part Two',
            genre: 'Sci-Fi',
            language: 'English',
            duration: '2h 46m',
            rating: '8.5',
            status: 'Coming Soon',
            image: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
        },
        {
            id: 5,
            name: 'Avengers: Endgame',
            genre: 'Action',
            language: 'English',
            duration: '3h 1m',
            rating: '8.4',
            status: 'Now Showing',
            image: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
        },
        {
            id: 6,
            name: 'Joker',
            genre: 'Drama',
            language: 'English',
            duration: '2h 2m',
            rating: '8.4',
            status: 'Coming Soon',
            image: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg',
        },
    ];

    return (
        <>


            {/* <section className="space-y-8"> */}
            <UserRoleNavbar></UserRoleNavbar>
            <section className="min-h-screen w-full bg-[#10111A] text-white space-y-8 p-4 sm:p-6 lg:p-8">

                {/* PAGE HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 text-violet-400 text-xs font-bold uppercase tracking-[0.2em] mb-3">
                            <FaFilm />
                            <span>Cinevo Collection</span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                            Explore <span className="text-violet-400">Movies.</span>
                        </h1>

                        <p className="text-gray-400 text-sm sm:text-base mt-3">
                            Discover your next favourite movie and book your experience.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-400">
                        <FaFire className="text-orange-400" />
                        <span>Discover what's trending</span>
                    </div>
                </div>

                {/* SEARCH SECTION */}
                <div className="bg-[#171923] border border-white/[0.07] rounded-2xl p-3 sm:p-4">
                    <div className="flex flex-col md:flex-row gap-3">

                        <div className="flex-1 flex items-center gap-3 bg-[#22232e] border border-white/10 rounded-xl px-4 py-3.5">
                            <FaSearch className="text-violet-400 shrink-0" />

                            <input
                                type="text"
                                placeholder="Search movies, genres..."
                                className="w-full bg-transparent text-white text-sm outline-none placeholder:text-gray-500"
                            />
                        </div>

                        <div className="flex items-center gap-3 bg-[#22232e] border border-white/10 rounded-xl px-4 py-3 md:min-w-[180px]">
                            <FaSlidersH className="text-violet-400" />

                            <select className="w-full bg-transparent text-gray-200 text-sm outline-none cursor-pointer">
                                {genres.map((genre) => (
                                    <option key={genre} value={genre} className="bg-[#20212c]">
                                        {genre === 'All' ? 'All Genres' : genre}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <button className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-bold transition">
                            <FaSearch />
                            Search
                        </button>
                    </div>
                </div>

                {/* GENRE FILTERS */}
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <FaSlidersH className="text-violet-400 text-sm" />
                        <h3 className="text-white font-semibold text-sm">
                            Browse by Genre
                        </h3>
                    </div>

                    <div className="flex items-center gap-2 overflow-x-auto pb-2">
                        {genres.map((genre, index) => (
                            <button
                                key={genre}
                                className={`shrink-0 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all ${index === 0
                                    ? 'bg-violet-600 border-violet-500 text-white'
                                    : 'bg-[#171923] border-white/10 text-gray-400 hover:border-violet-500/50 hover:text-white'
                                    }`}
                            >
                                {genre}
                            </button>
                        ))}
                    </div>
                </div>

                {/* MOVIES HEADER */}
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-xl sm:text-2xl font-bold text-white">
                                All Movies
                            </h2>

                            <span className="bg-violet-500/15 text-violet-300 text-xs px-2.5 py-1 rounded-full font-bold">
                                {movies.length}
                            </span>
                        </div>

                        <p className="text-gray-500 text-xs sm:text-sm mt-1">
                            Find the perfect movie for your next outing.
                        </p>
                    </div>

                    <div className="hidden sm:flex items-center gap-2 text-gray-400 text-xs">
                        <FaCalendarAlt className="text-violet-400" />
                        Now Showing & Coming Soon
                    </div>
                </div>

                {/* MOVIE GRID */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-9">

                    {movies.map((movie) => (
                        <div key={movie.id} className="group min-w-0">

                            {/* MOVIE POSTER */}
                            <div className="relative aspect-[2/3] overflow-hidden rounded-xl sm:rounded-2xl bg-[#20212c] border border-white/[0.07]">

                                <img
                                    src={movie.image}
                                    alt={movie.name}
                                    loading="lazy"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/20" />

                                {/* STATUS */}
                                <span
                                    className={`absolute top-2 left-2 sm:top-3 sm:left-3 text-[9px] sm:text-[10px] font-bold px-2 py-1 rounded-md ${movie.status === 'Now Showing'
                                        ? 'bg-emerald-500/90 text-white'
                                        : 'bg-violet-600/90 text-white'
                                        }`}
                                >
                                    {movie.status}
                                </span>

                                {/* RATING */}
                                <div className="absolute top-2 right-2 sm:top-3 sm:right-3 flex items-center gap-1 bg-black/75 backdrop-blur-md px-2 py-1 rounded-lg">
                                    <FaStar className="text-yellow-400 text-[10px]" />
                                    <span className="text-white text-[10px] sm:text-xs font-bold">
                                        {movie.rating}
                                    </span>
                                </div>

                                {/* DESKTOP BOOK BUTTON */}
                                <div className="absolute inset-x-2 bottom-3 hidden sm:block opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                                    <button className="w-full flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-500 text-white py-3 rounded-xl text-xs font-bold shadow-xl">
                                        <FaTicketAlt />
                                        Book Tickets
                                    </button>
                                </div>
                            </div>

                            {/* MOVIE DETAILS */}
                            <div className="pt-3">
                                <h3 className="text-white font-bold text-sm sm:text-base truncate group-hover:text-violet-400 transition">
                                    {movie.name}
                                </h3>

                                <div className="flex flex-wrap items-center gap-1.5 mt-2 text-[10px] sm:text-xs text-gray-400">
                                    <span>{movie.genre}</span>
                                    <span className="text-gray-600">•</span>
                                    <span>{movie.language}</span>
                                </div>

                                <div className="flex items-center gap-2 mt-2 text-[10px] sm:text-xs text-gray-500">
                                    <FaClock className="text-violet-400" />
                                    <span>{movie.duration}</span>
                                </div>

                                {/* MOBILE BOOK BUTTON */}
                                <button className="sm:hidden w-full mt-3 py-2.5 rounded-lg bg-violet-600/15 border border-violet-500/30 text-violet-300 text-xs font-bold flex items-center justify-center gap-2">
                                    <FaTicketAlt />
                                    Book Tickets
                                </button>
                            </div>
                        </div>
                    ))}

                </div>
                <Footer></Footer>
            </section>
        </>
    );
}

export default UserMovies;
