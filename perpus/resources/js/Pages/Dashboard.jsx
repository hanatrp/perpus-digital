import React from 'react';
import { Head, Link } from '@inertiajs/react';
import LibraryLayout from '@/Layouts/LibraryLayout';
import StatsCard from '@/Components/StatsCard';
import StatusBadge from '@/Components/StatusBadge';

export default function Dashboard({ stats, recent_transactions, categories }) {
    return (
        <LibraryLayout
            header={
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-brand-on-surface">Dashboard Overview</h1>
                    <p className="text-sm text-brand-on-surface-variant mt-1">Real-time statistics and activities for the library system.</p>
                </div>
            }
        >
            <Head title="Library Dashboard" />

            {/* Stats Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatsCard
                    title="Total Books Catalogued"
                    value={stats.total_books}
                    statusColor="info"
                    description="Aggregate copies in system"
                    icon={
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                        </svg>
                    }
                />
                <StatsCard
                    title="Available for Borrowing"
                    value={stats.available_books}
                    statusColor="success"
                    description="Ready on the shelves"
                    icon={
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    }
                />
                <StatsCard
                    title="Currently Checked Out"
                    value={stats.borrowed_books}
                    statusColor="warning"
                    description="Borrowed by active readers"
                    icon={
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path>
                        </svg>
                    }
                />
                <StatsCard
                    title="Overdue Returns"
                    value={stats.overdue_books}
                    statusColor="error"
                    description="Requires librarian follow-up"
                    icon={
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    }
                />
            </div>

            {/* Dashboard Analytics & Activities Split Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Activities/Transactions */}
                <div className="bg-white border border-brand-surface-container rounded-xl shadow-sm overflow-hidden lg:col-span-2">
                    <div className="p-6 border-b border-brand-surface-container flex items-center justify-between">
                        <h2 className="text-lg font-bold text-brand-on-surface">Recent Circulations</h2>
                        <Link href={route('transactions.index')} className="text-xs font-semibold text-brand-primary hover:text-brand-primary-dark hover:underline">
                            View All Logs
                        </Link>
                    </div>
                    {recent_transactions.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="bg-brand-surface-low text-brand-on-surface-variant font-semibold border-b border-brand-surface-container">
                                        <th className="px-6 py-3 font-semibold text-xs uppercase tracking-wider">Book</th>
                                        <th className="px-6 py-3 font-semibold text-xs uppercase tracking-wider">Member</th>
                                        <th className="px-6 py-3 font-semibold text-xs uppercase tracking-wider">Borrowed At</th>
                                        <th className="px-6 py-3 font-semibold text-xs uppercase tracking-wider">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-brand-surface-container">
                                    {recent_transactions.map((tr) => (
                                        <tr key={tr.id} className="hover:bg-brand-surface-low/50 transition-colors">
                                            <td className="px-6 py-4 font-semibold text-brand-on-surface line-clamp-1 max-w-[200px]" title={tr.book_title}>
                                                {tr.book_title}
                                            </td>
                                            <td className="px-6 py-4 text-brand-on-surface-variant font-medium">
                                                {tr.member_name}
                                            </td>
                                            <td className="px-6 py-4 text-brand-on-surface-variant font-medium">
                                                {tr.borrowed_at}
                                            </td>
                                            <td className="px-6 py-4">
                                                <StatusBadge status={tr.status} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="p-12 text-center text-brand-on-surface-variant">
                            <p>No circulations logged yet.</p>
                        </div>
                    )}
                </div>

                {/* Book Categories breakdown */}
                <div className="bg-white border border-brand-surface-container rounded-xl shadow-sm p-6 flex flex-col justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-brand-on-surface mb-4">Books by Category</h2>
                        <div className="space-y-4">
                            {categories.map((cat) => (
                                <div key={cat.category}>
                                    <div className="flex justify-between items-center text-xs font-semibold text-brand-on-surface-variant mb-1">
                                        <span>{cat.category}</span>
                                        <span className="font-bold text-brand-on-surface">{cat.count} volumes</span>
                                    </div>
                                    <div className="w-full bg-brand-surface-low rounded-full h-2">
                                        <div 
                                            className="bg-brand-primary h-2 rounded-full" 
                                            style={{ 
                                                width: `${Math.min(100, (cat.count / (stats.total_books || 1)) * 100)}%` 
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8 pt-4 border-t border-brand-surface-container flex gap-2">
                        <Link 
                            href={route('books.index')}
                            className="flex-1 text-center py-2 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg font-semibold text-xs transition-colors"
                        >
                            Manage Inventory
                        </Link>
                        <Link 
                            href={route('transactions.index')}
                            className="flex-1 text-center py-2 border border-brand-surface-container hover:bg-brand-surface-low text-brand-on-surface rounded-lg font-semibold text-xs transition-colors"
                        >
                            New Borrowing
                        </Link>
                    </div>
                </div>
            </div>
        </LibraryLayout>
    );
}
