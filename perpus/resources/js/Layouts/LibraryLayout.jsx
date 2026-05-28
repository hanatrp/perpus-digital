import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import ThemeToggle from '@/Components/ThemeToggle';

export default function LibraryLayout({ children, header }) {
    const { auth, flash } = usePage().props;
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const user = auth?.user;

    const navLinks = [
        {
            name: 'Dashboard',
            url: route('dashboard'),
            active: route().current('dashboard'),
            icon: (
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z"></path>
                </svg>
            )
        },
        {
            name: 'Book Catalog',
            url: route('books.index'),
            active: route().current('books.*'),
            icon: (
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
            )
        },
        {
            name: 'Library Members',
            url: route('members.index'),
            active: route().current('members.*'),
            icon: (
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                </svg>
            )
        },
        {
            name: 'Transactions',
            url: route('transactions.index'),
            active: route().current('transactions.*'),
            icon: (
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path>
                </svg>
            )
        }
    ];

    return (
        <div className="min-h-screen bg-brand-background dark:bg-slate-950 text-brand-on-background dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
            {/* Top Navigation Bar */}
            <header className="bg-white dark:bg-slate-900 border-b border-brand-surface-container dark:border-slate-800 h-16 flex items-center justify-between px-6 sticky top-0 z-40 shadow-sm transition-colors duration-200">
                <div className="flex items-center">
                    <button 
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
                        className="md:hidden p-2 rounded-lg text-brand-on-surface-variant dark:text-slate-400 hover:bg-brand-surface-low dark:hover:bg-slate-800 mr-3 focus:outline-none"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                    <Link href="/" className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center text-white font-bold text-lg">L</span>
                        <span className="font-bold text-lg tracking-tight text-brand-secondary dark:text-teal-400">PerpusDigital</span>
                    </Link>
                </div>

                {/* Right Area: User Info / Auth */}
                <div className="flex items-center gap-4">
                    <ThemeToggle />

                    <Link 
                        href="/" 
                        className="text-sm font-semibold text-brand-primary hover:text-brand-primary-dark transition-colors mr-2 flex items-center gap-1"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                        Public Catalog
                    </Link>

                    {user ? (
                        <div className="flex items-center gap-3 border-l border-brand-surface-container dark:border-slate-800 pl-4">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-medium text-brand-on-surface dark:text-slate-200 leading-tight">{user.name}</p>
                                <p className="text-xs text-brand-on-surface-variant dark:text-slate-400">Librarian</p>
                            </div>
                            <Link 
                                href={route('logout')} 
                                method="post" 
                                as="button" 
                                className="p-2 rounded-lg text-brand-error hover:bg-brand-error-container dark:hover:bg-red-950/40 hover:text-brand-error transition-all"
                                title="Sign Out"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                                </svg>
                            </Link>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2 border-l border-brand-surface-container dark:border-slate-800 pl-4">
                            <Link 
                                href={route('login')} 
                                className="px-4 py-2 text-sm font-medium text-brand-primary hover:bg-brand-surface-low dark:hover:bg-slate-800 rounded-lg transition-all"
                            >
                                Log In
                            </Link>
                        </div>
                    )}
                </div>
            </header>

            <div className="flex flex-1 relative">
                {/* Sidebar - Desktop */}
                <aside className="w-[280px] bg-brand-secondary dark:bg-slate-900 text-white hidden md:flex flex-col border-r border-brand-secondary dark:border-slate-800 py-6 px-4 shrink-0 min-h-[calc(100vh-4rem)]">
                    <div className="mb-8 px-2">
                        <p className="text-xs text-brand-on-secondary-container dark:text-slate-400 uppercase tracking-widest font-semibold opacity-60">Management Console</p>
                    </div>
                    <nav className="flex-1 space-y-1">
                        {navLinks.map((link) => (
                            <Link 
                                key={link.name} 
                                href={link.url}
                                className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all group ${
                                    link.active 
                                        ? 'bg-brand-primary text-white font-semibold' 
                                        : 'text-gray-300 hover:bg-slate-800 hover:text-white'
                                }`}
                            >
                                <span className={link.active ? 'text-white' : 'text-gray-400 group-hover:text-white'}>
                                    {link.icon}
                                </span>
                                {link.name}
                            </Link>
                        ))}
                    </nav>
                    <div className="border-t border-slate-800 dark:border-slate-800 pt-6 mt-6 px-2 text-xs text-gray-500">
                        <p>© 2026 PerpusDigital</p>
                        <p className="mt-1">Version 1.0.0 (Stable)</p>
                    </div>
                </aside>

                {/* Sidebar - Mobile Menu Overlay */}
                {isMobileMenuOpen && (
                    <>
                        <div 
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 bg-black/50 z-40 md:hidden"
                        />
                        <aside className="fixed top-16 left-0 bottom-0 w-[280px] bg-brand-secondary dark:bg-slate-900 text-white z-50 flex flex-col p-6 animate-slide-in md:hidden">
                            <nav className="flex-1 space-y-1">
                                {navLinks.map((link) => (
                                    <Link 
                                        key={link.name} 
                                        href={link.url}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                                            link.active 
                                                ? 'bg-brand-primary text-white font-semibold' 
                                                : 'text-gray-300 hover:bg-slate-800'
                                        }`}
                                    >
                                        <span className={link.active ? 'text-white' : 'text-gray-400'}>
                                            {link.icon}
                                        </span>
                                        {link.name}
                                    </Link>
                                ))}
                            </nav>
                        </aside>
                    </>
                )}

                {/* Main Content Area */}
                <main className="flex-1 overflow-x-hidden flex flex-col p-6 md:p-8">
                    {/* Header line */}
                    {header && (
                        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            {header}
                        </div>
                    )}

                    {/* Alerts / Flash Banners */}
                    {flash?.success && (
                        <div className="mb-6 p-4 rounded-lg bg-teal-50 dark:bg-teal-950/20 border-l-4 border-brand-primary text-brand-primary-dark dark:text-teal-400 flex items-center justify-between shadow-sm">
                            <div className="flex items-center">
                                <svg className="w-5 h-5 mr-3 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                <span className="text-sm font-medium">{flash.success}</span>
                            </div>
                        </div>
                    )}
                    {flash?.error && (
                        <div className="mb-6 p-4 rounded-lg bg-red-50 dark:bg-red-950/20 border-l-4 border-brand-error text-brand-error dark:text-red-400 flex items-center justify-between shadow-sm">
                            <div className="flex items-center">
                                <svg className="w-5 h-5 mr-3 text-brand-error" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                <span className="text-sm font-medium">{flash.error}</span>
                            </div>
                        </div>
                    )}

                    {/* Children views */}
                    <div className="flex-1">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
