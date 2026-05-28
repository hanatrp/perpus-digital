import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import BookCard from '@/Components/BookCard';
import ThemeToggle from '@/Components/ThemeToggle';

export default function Catalog({ books, categories, filters, auth }) {
    const [search, setSearch] = useState(filters.search || '');
    const [category, setCategory] = useState(filters.category || '');
    const [selectedBook, setSelectedBook] = useState(null);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        router.get(route('catalog'), { search, category }, { preserveState: true });
    };

    const handleCategoryChange = (cat) => {
        setCategory(cat);
        router.get(route('catalog'), { search, category: cat }, { preserveState: true });
    };

    const handleReset = () => {
        setSearch('');
        setCategory('');
        router.get(route('catalog'), {});
    };

    return (
        <div className="min-h-screen bg-brand-background dark:bg-slate-950 text-brand-on-background dark:text-slate-100 font-sans transition-colors duration-200">
            <Head title="Digital Library Catalog" />

            {/* Header / Navbar */}
            <header className="bg-white dark:bg-slate-900 border-b border-brand-surface-container dark:border-slate-800 h-16 flex items-center justify-between px-6 md:px-12 sticky top-0 z-40 shadow-sm transition-colors duration-200">
                <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center text-white font-bold text-lg">L</span>
                    <span className="font-bold text-lg tracking-tight text-brand-secondary dark:text-teal-400">PerpusDigital</span>
                </div>
                <div className="flex items-center gap-4">
                    <ThemeToggle />

                    {auth?.user ? (
                        <Link 
                            href={route('dashboard')} 
                            className="px-4 py-2 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark rounded-lg shadow-sm transition-all flex items-center gap-2"
                        >
                            Go to Dashboard
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                            </svg>
                        </Link>
                    ) : auth?.member ? (
                        <div className="flex items-center gap-3">
                            <Link 
                                href={route('member.dashboard')} 
                                className="px-4 py-2 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-primary-dark rounded-lg shadow-sm transition-all"
                            >
                                My Borrowed Books
                            </Link>
                            <Link 
                                href={route('member.logout')} 
                                method="post"
                                as="button"
                                className="px-3 py-2 text-sm font-semibold text-brand-error border border-brand-error dark:border-red-500/50 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-all"
                            >
                                Logout
                            </Link>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link 
                                href={route('member.login')} 
                                className="px-4 py-2 text-sm font-semibold text-brand-primary border border-brand-primary hover:bg-brand-surface-low dark:hover:bg-slate-800 rounded-lg transition-all flex items-center gap-2"
                            >
                                Member Login
                            </Link>
                            <Link 
                                href={route('login')} 
                                className="px-3 py-2 text-sm font-semibold text-brand-on-surface-variant dark:text-slate-400 hover:text-brand-on-surface dark:hover:text-slate-200 transition-all"
                            >
                                Librarian Login
                            </Link>
                        </div>
                    )}
                </div>
            </header>

            {/* Hero / Banner */}
            <section className="bg-brand-secondary dark:bg-slate-900 text-white py-16 px-6 md:px-12 text-center relative overflow-hidden transition-colors duration-200">
                <div className="absolute inset-0 bg-gradient-to-r from-brand-primary-dark/20 to-black/40 mix-blend-multiply" />
                <div className="relative z-10 max-w-3xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white dark:text-slate-100">Integrated Digital Library Catalog</h1>
                    <p className="text-base md:text-lg text-gray-300 dark:text-slate-300 font-medium">
                        Search and discover catalogued books, check availability, and manage readings.
                    </p>
                </div>
            </section>

            {/* Catalog Grid & Filters */}
            <main className="max-w-7xl mx-auto px-6 md:px-12 py-12">
                {/* Search and Filters panel */}
                <div className="bg-white dark:bg-slate-900 border border-brand-surface-container dark:border-slate-800 rounded-xl p-6 shadow-sm mb-10 transition-colors duration-200">
                    <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                                </svg>
                            </span>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by book title, author, or ISBN..."
                                className="w-full pl-10 pr-4 py-3 bg-brand-surface-low dark:bg-slate-800 border border-brand-surface-container dark:border-slate-700 rounded-lg text-brand-on-surface dark:text-slate-200 placeholder-gray-400 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 transition-all"
                            />
                        </div>

                        <div className="w-full md:w-64">
                            <select
                                value={category}
                                onChange={(e) => handleCategoryChange(e.target.value)}
                                className="w-full px-4 py-3 bg-brand-surface-low dark:bg-slate-800 border border-brand-surface-container dark:border-slate-700 rounded-lg text-brand-on-surface dark:text-slate-200 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 transition-all font-medium"
                            >
                                <option value="">All Categories</option>
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        <div className="flex gap-2">
                            <button
                                type="submit"
                                className="px-6 py-3 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg font-semibold shadow-sm transition-all"
                            >
                                Search
                            </button>
                            {(search || category) && (
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="px-4 py-3 border border-brand-surface-container dark:border-slate-700 text-brand-on-surface dark:text-slate-300 hover:bg-brand-surface-low dark:hover:bg-slate-800 rounded-lg font-medium transition-all"
                                >
                                    Reset
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* Grid */}
                {books.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {books.map((book) => (
                            <BookCard
                                key={book.id}
                                book={book}
                                onActionClick={(b) => setSelectedBook(b)}
                                actionLabel="View Details"
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white dark:bg-slate-900 border border-brand-surface-container dark:border-slate-800 rounded-xl transition-colors duration-200">
                        <svg className="w-16 h-16 mx-auto text-gray-300 dark:text-slate-750 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                        </svg>
                        <h3 className="text-lg font-bold text-brand-on-surface dark:text-slate-100">No Books Found</h3>
                        <p className="text-sm text-brand-on-surface-variant dark:text-slate-400 mt-1">Try expanding your search parameters or category filter.</p>
                    </div>
                )}
            </main>

            {/* Book Details Modal */}
            {selectedBook && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
                    <div className="bg-white dark:bg-slate-900 border border-brand-surface-container dark:border-slate-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative animate-scale-up shadow-2xl flex flex-col md:flex-row transition-colors duration-200">
                        {/* Close button */}
                        <button 
                            onClick={() => setSelectedBook(null)}
                            className="absolute top-4 right-4 p-2 rounded-full bg-black/10 hover:bg-black/20 text-brand-on-surface dark:text-slate-400 md:text-white md:bg-black/40 hover:md:bg-black/60 transition-all z-10"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>

                        {/* Cover preview on left side of modal */}
                        <div className="w-full md:w-2/5 bg-brand-surface-low dark:bg-slate-955 aspect-[3/4] md:aspect-auto flex items-center justify-center relative border-r border-brand-surface-container dark:border-slate-800 shrink-0">
                            {selectedBook.cover_url ? (
                                <img src={selectedBook.cover_url} alt={selectedBook.title} className="w-full h-full object-cover" />
                            ) : (
                                <div className="absolute inset-0 flex flex-col justify-between p-6 bg-gradient-to-br from-brand-primary/20 to-brand-secondary/80 text-white">
                                    <div className="text-xs font-bold tracking-widest uppercase opacity-75">{selectedBook.category}</div>
                                    <div className="my-auto text-center">
                                        <h4 className="font-bold text-lg leading-snug line-clamp-4">{selectedBook.title}</h4>
                                    </div>
                                    <div className="text-xs text-right font-medium opacity-75">by {selectedBook.author}</div>
                                </div>
                            )}
                        </div>

                        {/* Text info on right side */}
                        <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">{selectedBook.category}</span>
                                <h2 className="text-2xl font-bold mt-1 text-brand-on-surface dark:text-slate-100 leading-tight">{selectedBook.title}</h2>
                                <p className="text-sm font-semibold text-brand-on-surface-variant dark:text-slate-400 mt-1">by {selectedBook.author}</p>
                                
                                <div className="mt-4 space-y-2 border-t border-b border-brand-surface-container dark:border-slate-800 py-3">
                                    <p className="text-xs text-brand-on-surface-variant dark:text-slate-400"><span className="font-semibold text-brand-on-surface dark:text-slate-200">ISBN:</span> {selectedBook.isbn}</p>
                                    <p className="text-xs text-brand-on-surface-variant dark:text-slate-400"><span className="font-semibold text-brand-on-surface dark:text-slate-200">Copies Total:</span> {selectedBook.copies_total}</p>
                                    <p className="text-xs text-brand-on-surface-variant dark:text-slate-400"><span className="font-semibold text-brand-on-surface dark:text-slate-200">Copies Available:</span> {selectedBook.copies_available}</p>
                                </div>

                                <p className="text-sm text-brand-on-surface-variant dark:text-slate-300 mt-4 leading-relaxed whitespace-pre-line">
                                    {selectedBook.description || "No description available for this book."}
                                </p>
                            </div>

                            <div className="mt-6 flex gap-2">
                                <button
                                    onClick={() => setSelectedBook(null)}
                                    className="flex-1 py-2.5 border border-brand-surface-container dark:border-slate-800 text-brand-on-surface dark:text-slate-200 hover:bg-brand-surface-low dark:hover:bg-slate-850 rounded-lg font-semibold text-sm transition-all"
                                >
                                    Close Catalog Details
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
