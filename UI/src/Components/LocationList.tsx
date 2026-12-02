

import { useEffect, useState } from "react";
import {
    MapPin,
    Navigation,
    Search,
    X,
    Loader2,
    LocateFixed,
    Check,
    Clapperboard,
    ChevronRight,
} from "lucide-react";

const popularCities = [
    "Bengaluru",
    "Chennai",
    "Hyderabad",
    "Mumbai",
    "Delhi",
    "Pune",
    "Kochi",
    "Coimbatore",
    "Kolkata",
    "Mysuru",
    "Vellore",
    "Madurai",
];

function LocationList({ islocationpoup, onclose, onLocationSelect }: any) {
    const [selectedCity, setSelectedCity] = useState("Bengaluru");
    const [searchCity, setSearchCity] = useState("");
    const [loading, setLoading] = useState(false);
    const [locationError, setLocationError] = useState("");

    // Close popup using Escape key
    useEffect(() => {
        if (!islocationpoup) return;

        const handleEscape = (event: any) => {
            if (event.key === "Escape") {
                onclose?.();
            }
        };

        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("keydown", handleEscape);
        };
    }, [islocationpoup, onclose]);

    // Search cities
    const filteredCities = popularCities.filter((city) =>
        city.toLowerCase().includes(searchCity.toLowerCase())
    );

    // Select city
    const handleCitySelect = (city: any) => {
        setSelectedCity(city);
        setLocationError("");

        onLocationSelect?.(city);
    };

    // Detect current location
    const handleCurrentLocation = () => {
        setLocationError("");

        if (!navigator.geolocation) {
            setLocationError("Geolocation is not supported by your browser.");
            return;
        }

        setLoading(true);

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;

                    const response = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
                    );

                    if (!response.ok) {
                        throw new Error("Unable to detect your location.");
                    }

                    const data = await response.json();
                    const address = data.address || {};

                    const detectedCity =
                        address.city ||
                        address.town ||
                        address.village ||
                        address.municipality ||
                        address.suburb ||
                        address.county ||
                        "Unknown Location";

                    setSelectedCity(detectedCity);
                    onLocationSelect?.(detectedCity, {
                        latitude,
                        longitude,
                    });
                } catch (error) {
                    setLocationError(
                        "Unable to find your location. Please try again."
                    );
                } finally {
                    setLoading(false);
                }
            },
            (error) => {
                setLoading(false);

                if (error.code === error.PERMISSION_DENIED) {
                    setLocationError(
                        "Location permission denied. Please allow location access."
                    );
                } else if (error.code === error.TIMEOUT) {
                    setLocationError("Location request timed out. Try again.");
                } else {
                    setLocationError("Unable to detect your current location.");
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 60000,
            }
        );
    };

    if (!islocationpoup) return null;

    return (
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center
      bg-black/80 backdrop-blur-md p-0 sm:p-4 md:p-6"
            onClick={onclose}
        >
            {/* POPUP CONTAINER */}
            <div
                onClick={(e) => e.stopPropagation()}
                className="relative flex h-full w-full flex-col overflow-hidden
        border border-white/10 bg-[#09090f] text-white shadow-2xl
        sm:h-auto sm:max-h-[92vh] sm:max-w-3xl sm:rounded-2xl
        lg:max-w-4xl"
            >
                {/* BACKGROUND EFFECTS */}
                <div className="pointer-events-none absolute -left-32 -top-32
        h-72 w-72 rounded-full bg-violet-600/10 blur-[100px]" />

                <div className="pointer-events-none absolute -bottom-32
        -right-32 h-72 w-72 rounded-full bg-fuchsia-600/10 blur-[100px]" />

                {/* HEADER */}
                <div className="relative z-20 flex shrink-0 items-center
        justify-between border-b border-white/10 bg-[#11101a]
        px-4 py-4 sm:px-6">

                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center
            rounded-xl border border-violet-500/20 bg-violet-500/10">
                            <Clapperboard size={21} className="text-violet-400" />
                        </div>

                        <div>
                            <h2 className="text-lg font-black tracking-tight">
                                Cine<span className="text-violet-400">vo.</span>
                            </h2>

                            <p className="text-[10px] font-medium uppercase
              tracking-[0.2em] text-gray-500">
                                Movie discovery
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={onclose}
                        aria-label="Close location popup"
                        className="flex h-10 w-10 items-center justify-center
            rounded-xl border border-white/10 bg-white/5
            text-gray-400 transition hover:border-red-500/30
            hover:bg-red-500/10 hover:text-red-400"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* SCROLLABLE CONTENT */}
                <div className="relative min-h-0 flex-1 overflow-y-auto
        overscroll-contain">

                    <div className="relative mx-auto w-full max-w-3xl
          px-4 py-8 sm:px-7 sm:py-10 md:px-10">

                        {/* TITLE */}
                        <div className="mb-8 text-center">

                            <div className="mx-auto mb-5 flex h-16 w-16
              items-center justify-center rounded-2xl
              border border-violet-500/20 bg-violet-500/10
              shadow-[0_0_40px_rgba(139,92,246,0.12)]">
                                <MapPin size={30} className="text-violet-400" />
                            </div>

                            <h1 className="text-2xl font-black tracking-tight
              sm:text-3xl md:text-4xl">
                                Where are you{" "}
                                <span className="text-violet-400">watching?</span>
                            </h1>

                            <p className="mx-auto mt-3 max-w-md text-sm
              leading-6 text-gray-400">
                                Choose your location to discover nearby cinemas,
                                movies and available showtimes.
                            </p>
                        </div>

                        {/* CURRENT LOCATION */}
                        <button
                            onClick={handleCurrentLocation}
                            disabled={loading}
                            className="group flex w-full items-center gap-4
              rounded-2xl border border-violet-500/30
              bg-gradient-to-r from-violet-600/15
              to-fuchsia-600/10 p-4 text-left
              transition duration-300 hover:border-violet-400/60
              hover:bg-violet-500/15 disabled:cursor-not-allowed
              disabled:opacity-60 sm:p-5"
                        >
                            <div className="flex h-12 w-12 shrink-0
              items-center justify-center rounded-xl
              bg-violet-500/15 text-violet-400
              transition group-hover:bg-violet-500/25">
                                {loading ? (
                                    <Loader2 size={23} className="animate-spin" />
                                ) : (
                                    <Navigation size={23} />
                                )}
                            </div>

                            <div className="min-w-0 flex-1">
                                <h3 className="font-bold text-white">
                                    {loading
                                        ? "Detecting your location..."
                                        : "Use my current location"}
                                </h3>

                                <p className="mt-1 text-xs text-gray-400">
                                    Automatically detect your nearby cinemas
                                </p>
                            </div>

                            {!loading && (
                                <ChevronRight
                                    size={20}
                                    className="shrink-0 text-violet-400
                  transition group-hover:translate-x-1"
                                />
                            )}
                        </button>

                        {/* LOCATION ERROR */}
                        {locationError && (
                            <p className="mt-3 rounded-xl border border-red-500/20
              bg-red-500/10 px-4 py-3 text-xs text-red-400">
                                {locationError}
                            </p>
                        )}

                        {/* DIVIDER */}
                        <div className="my-8 flex items-center gap-4">
                            <div className="h-px flex-1 bg-white/10" />

                            <span className="text-[10px] font-bold uppercase
              tracking-[0.2em] text-gray-500">
                                Or choose your city
                            </span>

                            <div className="h-px flex-1 bg-white/10" />
                        </div>

                        {/* SEARCH */}
                        <div className="mb-6">
                            <div className="group flex items-center gap-3
              rounded-xl border border-white/10 bg-[#14131d]
              px-4 transition focus-within:border-violet-500/60
              focus-within:ring-2 focus-within:ring-violet-500/10">

                                <Search
                                    size={19}
                                    className="shrink-0 text-gray-500
                  transition group-focus-within:text-violet-400"
                                />

                                <input
                                    type="text"
                                    value={searchCity}
                                    onChange={(e) => setSearchCity(e.target.value)}
                                    placeholder="Search your city..."
                                    className="h-12 w-full min-w-0 bg-transparent
                  text-sm text-white outline-none
                  placeholder:text-gray-600"
                                />

                                {searchCity && (
                                    <button
                                        onClick={() => setSearchCity("")}
                                        className="text-gray-500 hover:text-white"
                                        aria-label="Clear search"
                                    >
                                        <X size={17} />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* POPULAR CITIES */}
                        <div>
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="text-xs font-bold uppercase
                tracking-[0.15em] text-gray-400">
                                    Popular cities
                                </h3>

                                <span className="text-xs text-gray-600">
                                    {filteredCities.length} cities
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-3
              sm:grid-cols-3 md:grid-cols-4">

                                {filteredCities.map((city) => {
                                    const isSelected = selectedCity === city;

                                    return (
                                        <button
                                            key={city}
                                            onClick={() => handleCitySelect(city)}
                                            className={`group relative flex min-h-[76px]
                      items-center gap-2 rounded-xl border p-3
                      text-left transition duration-200
                      ${isSelected
                                                    ? "border-violet-500/60 bg-violet-500/15"
                                                    : "border-white/10 bg-[#12111a] hover:border-violet-500/40 hover:bg-violet-500/5"
                                                }`}
                                        >
                                            <div className={`flex h-9 w-9 shrink-0
                      items-center justify-center rounded-lg
                      ${isSelected
                                                    ? "bg-violet-500/20 text-violet-300"
                                                    : "bg-white/5 text-gray-500 group-hover:text-violet-400"
                                                }`}>
                                                <MapPin size={17} />
                                            </div>

                                            <span className={`min-w-0 flex-1 truncate
                      text-xs font-semibold sm:text-sm
                      ${isSelected
                                                    ? "text-white"
                                                    : "text-gray-300"
                                                }`}>
                                                {city}
                                            </span>

                                            {isSelected && (
                                                <Check
                                                    size={16}
                                                    className="shrink-0 text-violet-400"
                                                />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>

                            {filteredCities.length === 0 && (
                                <div className="rounded-xl border border-white/10
                bg-white/[0.03] px-4 py-10 text-center">
                                    <MapPin
                                        size={25}
                                        className="mx-auto mb-3 text-gray-600"
                                    />

                                    <p className="text-sm font-semibold text-gray-300">
                                        No city found
                                    </p>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Try searching with another city name.
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* SELECTED LOCATION */}
                        <div className="mt-8 flex flex-col gap-4 rounded-xl
            border border-white/10 bg-white/[0.03] p-4
            sm:flex-row sm:items-center sm:justify-between">

                            <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0
                items-center justify-center rounded-xl
                bg-emerald-500/10 text-emerald-400">
                                    <LocateFixed size={20} />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-[10px] font-bold uppercase
                  tracking-wider text-gray-500">
                                        Selected location
                                    </p>

                                    <p className="mt-1 truncate text-sm
                  font-bold text-white">
                                        {selectedCity}
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={() => {
                                    onLocationSelect?.(selectedCity);
                                    onclose?.();
                                }}
                                className="flex w-full items-center
                justify-center gap-2 rounded-xl
                bg-violet-600 px-6 py-3 text-sm font-bold
                text-white shadow-lg shadow-violet-900/20
                transition hover:bg-violet-500
                active:scale-[0.98] sm:w-auto"
                            >
                                Confirm location
                                <ChevronRight size={17} />
                            </button>
                        </div>

                        {/* FOOTER */}
                        <p className="mt-7 text-center text-[10px]
            leading-5 text-gray-600">
                            Your location helps Cinevo find cinemas and
                            movie showtimes near you.
                        </p>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default LocationList;
