import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const PublicNavbar: React.FC = () => {
    const isAuthenticated = true; // Always authenticated in local/OSS mode
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    return (
        <nav className="w-full border-b border-zinc-100 bg-white sticky top-0 z-50">
            <div className="flex justify-between items-center px-6 py-4 md:px-12 max-w-[1400px] mx-auto">
                <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity z-50 relative">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center overflow-hidden">
                        <img src="/favicon.png" alt="CloudPad" className="w-full h-full object-contain" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-zinc-950">CloudPad</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex gap-8 items-center">
                    <Link to="/contact" className="text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors">
                        Contact
                    </Link>
                    {isAuthenticated ? (
                        <Link
                            to="/projects"
                            className="px-5 py-2.5 bg-zinc-950 text-white rounded-md text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
                        >
                            Dashboard
                            <ArrowRight size={16} />
                        </Link>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="text-zinc-500 hover:text-zinc-950 text-sm font-medium transition-colors"
                            >
                                Sign In
                            </Link>
                            <Link
                                to="/signup"
                                className="px-5 py-2.5 bg-zinc-950 text-white rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
                            >
                                Get Started
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="md:hidden z-50 relative p-2 text-zinc-600 hover:text-zinc-950"
                >
                    <div className="w-6 h-5 flex flex-col justify-between">
                        <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                        <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
                        <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2.5' : ''}`} />
                    </div>
                </button>

                {/* Mobile Overlay */}
                <div className={`fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8 transition-all duration-300 md:hidden ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
                    <Link
                        to="/contact"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-2xl font-medium text-zinc-600 hover:text-zinc-950"
                    >
                        Contact
                    </Link>
                    {isAuthenticated ? (
                        <Link
                            to="/projects"
                            onClick={() => setIsMenuOpen(false)}
                            className="text-2xl font-bold text-zinc-950 flex items-center gap-2"
                        >
                            Dashboard
                            <ArrowRight size={24} />
                        </Link>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                onClick={() => setIsMenuOpen(false)}
                                className="text-2xl font-medium text-zinc-600 hover:text-zinc-950"
                            >
                                Sign In
                            </Link>
                            <Link
                                to="/signup"
                                onClick={() => setIsMenuOpen(false)}
                                className="px-8 py-4 bg-zinc-950 text-white rounded-lg text-xl font-medium hover:opacity-90 active:scale-95 transition-all"
                            >
                                Get Started
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};
