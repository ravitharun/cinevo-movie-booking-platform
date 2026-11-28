
    import {
        Film,
        Play,
        Ticket,
        Popcorn,
        Clapperboard
    } from "lucide-react";

    function AuthLayout({ children }: any) {
        return (
            <div className="min-h-screen flex bg-[#09090f] text-white relative overflow-hidden">

                {/* Background Effects */}
                <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-600/20 blur-[130px] rounded-full pointer-events-none" />
                <div className="absolute -bottom-40 right-10 w-96 h-96 bg-pink-600/20 blur-[130px] rounded-full pointer-events-none" />

                {/* Left Section */}
                <div className="hidden lg:flex w-1/2 min-h-screen flex-col justify-between px-16 xl:px-24 py-14 relative bg-gradient-to-br from-[#171024] via-[#100d19] to-[#09090f]">

                    <div className="flex items-center gap-3">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500">
                            <Film size={25} />
                        </div>
                        <span className="text-2xl font-extrabold tracking-[4px]">
                            CINEVO
                        </span>
                    </div>

                    <div className="max-w-xl">

                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-400/20 text-purple-300 text-xs tracking-widest mb-8">
                            <Play size={13} fill="currentColor" />
                            YOUR CINEMA EXPERIENCE
                        </div>

                        <h1 className="text-5xl xl:text-6xl font-extrabold leading-tight">
                            Movies are better
                            <br />
                            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                when shared.
                            </span>
                        </h1>

                        <p className="text-gray-400 mt-7 text-base leading-8 max-w-md">
                            Discover movies, explore theatres, book your
                            favourite seats and create unforgettable
                            movie moments with Cinevo.
                        </p>

                        <div className="flex flex-wrap gap-7 mt-10">

                            <div className="flex items-center gap-2 text-sm text-gray-300">
                                <Ticket className="text-purple-400" size={20} />
                                Easy Booking
                            </div>

                            <div className="flex items-center gap-2 text-sm text-gray-300">
                                <Popcorn className="text-purple-400" size={20} />
                                Best Experience
                            </div>

                            <div className="flex items-center gap-2 text-sm text-gray-300">
                                <Clapperboard className="text-purple-400" size={20} />
                                Latest Movies
                            </div>

                        </div>
                    </div>

                    <p className="text-gray-600 text-xs tracking-[2px]">
                        YOUR NEXT MOVIE EXPERIENCE STARTS HERE
                    </p>
                </div>

                {/* Right Section */}
                <div className="w-full lg:w-1/2 min-h-screen flex items-center justify-center px-5 py-10 relative z-10">

                    <div className="w-full max-w-md">

                        {/* Mobile Brand */}
                        <div className="lg:hidden flex items-center justify-center gap-3 mb-8 text-purple-300">
                            <Film size={25} />
                            <span className="text-xl font-extrabold tracking-[3px]">
                                CINEVO
                            </span>
                        </div>

                        {children}

                    </div>
                </div>

            </div>
        );
    }

    export default AuthLayout;
