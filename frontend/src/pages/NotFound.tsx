import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Ghost } from 'lucide-react';
import { PublicNavbar } from '../components/layout/PublicNavbar';
import { Footer } from '../components/layout/Footer';
import { SEO } from '../components/seo/SEO';

export const NotFound: React.FC = () => {
    return (
        <div className="h-screen overflow-y-auto bg-white text-zinc-950 font-sans flex flex-col">
            <SEO
                title="Page Not Found"
                description="The page you are looking for does not exist."
            />

            {/* Navbar with minimal options since we are lost */}
            <PublicNavbar />

            <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-2xl mx-auto">
                <div className="w-24 h-24 bg-zinc-50 rounded-full flex items-center justify-center mb-8 animate-in zoom-in duration-500">
                    <Ghost size={48} className="text-zinc-300" />
                </div>

                <h1 className="text-6xl font-bold tracking-tight text-zinc-900 mb-4">404</h1>
                <h2 className="text-2xl font-semibold text-zinc-800 mb-6">Page not found</h2>

                <p className="text-zinc-500 mb-10 max-w-md">
                    Sorry, we couldn't find the page you're looking for. It might have been moved, deleted, or never existed.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                        to="/"
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-zinc-950 text-white rounded-lg font-medium hover:bg-zinc-800 transition-all hover:-translate-y-0.5"
                    >
                        <Home size={18} />
                        Back to Home
                    </Link>
                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-white border border-zinc-200 text-zinc-700 rounded-lg font-medium hover:bg-zinc-50 transition-all"
                    >
                        <ArrowLeft size={18} />
                        Go Back
                    </button>
                </div>
            </main>

            <Footer />
        </div>
    );
};
