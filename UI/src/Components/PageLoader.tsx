
function PageLoader() {
    return (
        <div className="min-h-screen w-full bg-[#09090f] flex items-center justify-center relative overflow-hidden">

            {/* Background Glow */}
            <div className="absolute w-72 h-72 bg-violet-600/10 blur-[120px] rounded-full -top-20 -left-20" />
            <div className="absolute w-72 h-72 bg-purple-600/10 blur-[120px] rounded-full -bottom-20 -right-20" />

            {/* Main Loader */}
            <div className="relative z-10 flex flex-col items-center">

                {/* Animated Logo */}
                <div className="relative flex items-center justify-center mb-9">

                    <div className="absolute w-28 h-28 rounded-full border border-violet-500/10 animate-ping opacity-20" />

                    <div className="absolute w-24 h-24 rounded-full border border-violet-500/20" />

                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 flex items-center justify-center shadow-[0_0_50px_rgba(139,92,246,0.3)] animate-pulse">

                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            className="w-10 h-10 text-white"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M4 5.5C4 4.67 4.67 4 5.5 4h13c.83 0 1.5.67 1.5 1.5v13c0 .83-.67 1.5-1.5 1.5h-13C4.67 20 4 19.33 4 18.5v-13Z" />
                            <path d="m10 8 6 4-6 4V8Z" fill="currentColor" stroke="none" />
                        </svg>

                    </div>
                </div>

                {/* Brand */}
                <h1 className="text-3xl font-black tracking-[0.25em] text-white">
                    CINE<span className="text-violet-500">VO</span>
                </h1>

                <p className="text-gray-500 text-xs tracking-[0.25em] uppercase mt-2">
                    Your Movie Experience
                </p>

                {/* Loading Animation */}
                <div className="mt-10 w-48">

                    <div className="h-[3px] w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full w-1/2 bg-gradient-to-r from-violet-600 via-purple-400 to-violet-600 rounded-full animate-[loading_1.5s_ease-in-out_infinite]" />
                    </div>

                    <div className="flex items-center justify-center gap-2 mt-5">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />

                        <p className="text-gray-400 text-xs tracking-widest animate-pulse">
                            PREPARING YOUR EXPERIENCE
                        </p>
                    </div>

                </div>

            </div>

            {/* Bottom Text */}
            <div className="absolute bottom-8 text-center">
                <p className="text-gray-600 text-[10px] tracking-[0.3em] uppercase">
                    Discover • Experience • Enjoy
                </p>
            </div>

            {/* Custom Animation */}
            <style>{`
                @keyframes loading {
                    0% {
                        transform: translateX(-120%);
                    }
                    50% {
                        transform: translateX(100%);
                    }
                    100% {
                        transform: translateX(220%);
                    }
                }
            `}</style>

        </div>
    );
}

export default PageLoader;
