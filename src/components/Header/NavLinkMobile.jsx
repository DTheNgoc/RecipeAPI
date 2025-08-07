import React, { useState } from 'react';

const NavLinkMobile = ({ onNavLinkClick }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    
    return (
        <nav className="md:hidden">
            <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-white focus:outline-none"
                aria-label="Toggle menu"
            >
                <svg
                    className="h-8 w-8"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    {mobileMenuOpen ? (
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                        />
                    ) : (
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 6h16M4 12h16M4 18h16"
                        />
                    )}
                </svg>
            </button>
            {mobileMenuOpen && (
                <div className="absolute top-16 left-0 w-full bg-gradient-to-r from-orange-500 to-orange-800 shadow-lg rounded-b-lg z-50 flex flex-col items-center py-4 animate-fade-in">
                    <a href="#home" onClick={() => { setMobileMenuOpen(false); onNavLinkClick('home'); }}
                        className="block py-2 px-4 text-white hover:bg-orange-700 w-full text-center transition-colors duration-300">
                        Home
                    </a>
                    <a href="#room" onClick={() => { setMobileMenuOpen(false); onNavLinkClick('room'); }}
                        className="block py-2 px-4 text-white hover:bg-orange-700 w-full text-center transition-colors duration-300">
                        Rooms
                    </a>
                </div>
            )}
        </nav>
    );
};

export default NavLinkMobile;