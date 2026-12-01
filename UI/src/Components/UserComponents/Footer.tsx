
import React from "react";
import {
    FaFilm,
    FaInstagram,
    FaTwitter,
    FaGithub,
    FaHeart
} from "react-icons/fa";

function Footer() {
    return (
        <footer className="bg-[#10111a] border-t border-white/10 text-gray-400 mt-12">

            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                    {/* BRAND */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="bg-violet-600 p-2 rounded-lg">
                                <FaFilm className="text-white text-lg" />
                            </div>

                            <h2 className="text-xl font-bold text-white">
                                Cine<span className="text-violet-400">vo</span>
                            </h2>
                        </div>

                        <p className="text-sm leading-6 max-w-xs">
                            Discover movies, explore theatres, and create
                            unforgettable movie experiences with Cinevo.
                        </p>

                        <div className="flex items-center gap-4 mt-5">
                            <a href="#" aria-label="Instagram"
                                className="hover:text-violet-400 transition">
                                <FaInstagram size={18} />
                            </a>
                            <a href="#" aria-label="Twitter"
                                className="hover:text-violet-400 transition">
                                <FaTwitter size={18} />
                            </a>
                            <a href="https://github.com/ravitharun" target="_blank"
                                rel="noreferrer" aria-label="GitHub"
                                className="hover:text-violet-400 transition">
                                <FaGithub size={18} />
                            </a>
                        </div>
                    </div>

                    {/* EXPLORE */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Explore</h3>
                        <ul className="space-y-3 text-sm">
                            <li><a href="/movies" className="hover:text-violet-400 transition">Browse Movies</a></li>
                            <li><a href="/theatres" className="hover:text-violet-400 transition">Theatres</a></li>
                            <li><a href="/bookings" className="hover:text-violet-400 transition">My Bookings</a></li>
                            <li><a href="/groups" className="hover:text-violet-400 transition">Movie Groups</a></li>
                        </ul>
                    </div>

                    {/* SUPPORT */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Support</h3>
                        <ul className="space-y-3 text-sm">
                            <li><a href="/help" className="hover:text-violet-400 transition">Help Center</a></li>
                            <li><a href="/contact" className="hover:text-violet-400 transition">Contact Us</a></li>
                            <li><a href="/privacy" className="hover:text-violet-400 transition">Privacy Policy</a></li>
                            <li><a href="/terms" className="hover:text-violet-400 transition">Terms & Conditions</a></li>
                        </ul>
                    </div>

                    {/* TAGLINE */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Your Movie Experience</h3>
                        <p className="text-sm leading-6">
                            Find your favourite movies, plan with friends,
                            and enjoy every moment on the big screen.
                        </p>

                        <p className="text-violet-400 text-sm font-medium mt-4">
                            Your Story. Your Screen. Your Cinevo.
                        </p>
                    </div>

                </div>

                {/* BOTTOM BAR */}
                <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">

                    <p>
                        © {new Date().getFullYear()} Cinevo. All rights reserved.
                    </p>

                    <p className="flex items-center gap-1">
                        Made with <FaHeart className="text-red-500" /> for movie lovers
                    </p>

                </div>

            </div>
        </footer>
    );
}

export default Footer;
