import React from 'react';
import StatusBadge from './StatusBadge';

export default function BookCard({ book, onActionClick, actionLabel }) {
    const isAvailable = book.copies_available > 0;
    const availabilityStatus = isAvailable ? 'Available' : 'Overdue'; // Or 'Reserved'

    return (
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-brand-surface-container dark:border-slate-800 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group transition-colors duration-200">
            {/* Book Cover Container */}
            <div className="relative aspect-[3/4] w-full bg-brand-surface-low dark:bg-slate-950 overflow-hidden flex items-center justify-center border-b border-brand-surface-container dark:border-slate-800">
                {book.cover_url ? (
                    <img 
                        src={book.cover_url} 
                        alt={book.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                            // Fallback if image fails to load
                            e.target.onerror = null;
                            e.target.style.display = 'none';
                            e.target.parentNode.querySelector('.fallback-cover').style.display = 'flex';
                        }}
                    />
                ) : null}

                {/* Modern Fallback Cover */}
                <div 
                    className="fallback-cover absolute inset-0 flex flex-col justify-between p-4 bg-gradient-to-br from-brand-primary/20 to-brand-secondary/80 text-white"
                    style={{ display: book.cover_url ? 'none' : 'flex' }}
                >
                    <div className="text-[10px] font-bold tracking-widest uppercase opacity-75">{book.category}</div>
                    <div className="my-auto text-center">
                        <svg className="w-12 h-12 mx-auto opacity-40 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                        </svg>
                        <h4 className="font-bold text-sm leading-snug line-clamp-3 px-2">{book.title}</h4>
                    </div>
                    <div className="text-[10px] text-right font-medium opacity-75">by {book.author}</div>
                </div>

                {/* Badge Overlay */}
                <div className="absolute top-3 right-3">
                    <StatusBadge status={isAvailable ? 'Available' : 'Overdue'} />
                </div>
            </div>

            {/* Book Info */}
            <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-primary">{book.category}</span>
                    <h3 className="font-bold text-base mt-1 text-brand-on-surface dark:text-slate-100 line-clamp-2 leading-tight group-hover:text-brand-primary transition-colors" title={book.title}>
                        {book.title}
                    </h3>
                    <p className="text-xs text-brand-on-surface-variant dark:text-slate-400 font-medium mt-1">by {book.author}</p>
                    
                    <p className="text-xs text-gray-500 dark:text-slate-400 line-clamp-2 mt-3 leading-relaxed">
                        {book.description || "No description available for this volume."}
                    </p>
                </div>

                <div className="mt-4 pt-3 border-t border-brand-surface-container dark:border-slate-800 flex items-center justify-between">
                    <div className="text-xs text-brand-on-surface-variant dark:text-slate-400">
                        <span className="font-bold text-brand-on-surface dark:text-slate-200">{book.copies_available}</span> / {book.copies_total} available
                    </div>
                    {onActionClick && (
                        <button
                            onClick={() => onActionClick(book)}
                            disabled={!isAvailable && actionLabel === 'Checkout'}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm transition-all ${
                                isAvailable
                                    ? 'bg-brand-primary text-white hover:bg-brand-primary-dark'
                                    : 'bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-650 cursor-not-allowed'
                             }`}
                        >
                            {actionLabel}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
