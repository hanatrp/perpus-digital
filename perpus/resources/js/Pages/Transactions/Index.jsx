import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import LibraryLayout from '@/Layouts/LibraryLayout';
import StatusBadge from '@/Components/StatusBadge';

export default function Index({ transactions, books, members, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || '');
    const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

    // Form Hook for checkout
    const checkoutForm = useForm({
        book_id: '',
        member_id: '',
        duration_days: 14,
    });

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        router.get(route('transactions.index'), { search, status }, { preserveState: true });
    };

    const handleStatusChange = (e) => {
        setStatus(e.target.value);
        router.get(route('transactions.index'), { search, status: e.target.value }, { preserveState: true });
    };

    const handleCheckoutSubmit = (e) => {
        e.preventDefault();
        checkoutForm.post(route('transactions.checkout'), {
            onSuccess: () => {
                setIsCheckoutModalOpen(false);
                checkoutForm.reset();
            }
        });
    };

    const handleCheckin = (transactionId) => {
        if (confirm('Are you sure you want to log this book as returned?')) {
            router.post(route('transactions.checkin', transactionId));
        }
    };

    return (
        <LibraryLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-brand-on-surface">Circulation Records</h1>
                        <p className="text-sm text-brand-on-surface-variant mt-1">Manage checkouts, returns, and track borrow logs.</p>
                    </div>
                    <button
                        onClick={() => setIsCheckoutModalOpen(true)}
                        className="px-4 py-2.5 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg font-semibold text-sm shadow-sm transition-all flex items-center gap-2 self-start"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path>
                        </svg>
                        Checkout / Issue Book
                    </button>
                </div>
            }
        >
            <Head title="Circulation Logs" />

            {/* Filter Panel */}
            <div className="bg-white border border-brand-surface-container rounded-xl p-5 shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
                <form onSubmit={handleSearchSubmit} className="flex w-full md:w-auto flex-1 gap-2">
                    <div className="relative flex-1 max-w-md">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                            </svg>
                        </span>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search by book title or member name..."
                            className="w-full pl-9 pr-4 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface placeholder-gray-400 focus:outline-none focus:border-brand-primary"
                        />
                    </div>
                    <button type="submit" className="px-4 py-2 bg-brand-surface-low hover:bg-brand-surface-container border border-brand-surface-container text-brand-on-surface rounded-lg text-sm font-semibold transition-all">
                        Search
                    </button>
                </form>

                <div className="w-full md:w-48">
                    <select
                        value={status}
                        onChange={handleStatusChange}
                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary"
                    >
                        <option value="">All Statuses</option>
                        <option value="Active">Active / Borrowed</option>
                        <option value="Returned">Returned</option>
                        <option value="Overdue">Overdue</option>
                    </select>
                </div>
            </div>

            {/* Records Table */}
            <div className="bg-white border border-brand-surface-container rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                        <thead>
                            <tr className="bg-brand-surface-low text-brand-on-surface-variant font-semibold border-b border-brand-surface-container">
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Book Title</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Borrower Member</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Borrowed At</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Due Return Date</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Returned Date</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-right">Circulation</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-brand-surface-container">
                            {transactions.data.length > 0 ? (
                                transactions.data.map((tr) => (
                                    <tr key={tr.id} className="hover:bg-brand-surface-low/30 transition-colors">
                                        <td className="px-6 py-4 font-bold text-brand-on-surface line-clamp-1 max-w-[200px]" title={tr.book?.title}>
                                            {tr.book?.title}
                                        </td>
                                        <td className="px-6 py-4 text-brand-on-surface-variant font-medium">
                                            {tr.member?.name}
                                        </td>
                                        <td className="px-6 py-4 text-brand-on-surface-variant text-xs font-mono">
                                            {tr.borrowed_at ? new Date(tr.borrowed_at).toLocaleDateString() : '—'}
                                        </td>
                                        <td className="px-6 py-4 text-brand-on-surface-variant text-xs font-mono">
                                            {tr.due_at ? new Date(tr.due_at).toLocaleDateString() : '—'}
                                        </td>
                                        <td className="px-6 py-4 text-brand-on-surface-variant text-xs font-mono">
                                            {tr.returned_at ? new Date(tr.returned_at).toLocaleDateString() : 'Active'}
                                        </td>
                                        <td className="px-6 py-4">
                                            <StatusBadge status={tr.status} />
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            {tr.returned_at === null ? (
                                                <button
                                                    onClick={() => handleCheckin(tr.id)}
                                                    className="px-3 py-1.5 bg-teal-50 hover:bg-brand-primary text-brand-primary hover:text-white border border-teal-200 hover:border-brand-primary rounded-lg text-xs font-bold shadow-sm transition-all"
                                                >
                                                    Return Book
                                                </button>
                                            ) : (
                                                <span className="text-xs text-gray-400 font-medium">Archived</span>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="px-6 py-12 text-center text-brand-on-surface-variant font-medium">
                                        No borrow transactions cataloged.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {transactions.links && transactions.links.length > 3 && (
                    <div className="p-4 border-t border-brand-surface-container flex items-center justify-center gap-1 bg-brand-surface-low/20">
                        {transactions.links.map((link, idx) => {
                            if (link.url === null) return null;
                            return (
                                <button
                                    key={idx}
                                    onClick={() => router.get(link.url, { search, status }, { preserveState: true })}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                                        link.active
                                            ? 'bg-brand-primary text-white border-brand-primary'
                                            : 'bg-white border-brand-surface-container text-brand-on-surface hover:bg-brand-surface-low'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Checkout / Issue Book Modal */}
            {isCheckoutModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
                    <div className="bg-white border border-brand-surface-container rounded-xl max-w-md w-full p-6 shadow-2xl animate-scale-up relative">
                        <h2 className="text-xl font-bold text-brand-on-surface mb-4">Checkout Book to Member</h2>
                        <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Select Book</label>
                                <select
                                    required
                                    value={checkoutForm.data.book_id}
                                    onChange={e => checkoutForm.setData('book_id', e.target.value)}
                                    className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none"
                                >
                                    <option value="">-- Choose Book --</option>
                                    {books.map((b) => (
                                        <option key={b.id} value={b.id}>{b.title} ({b.copies_available} left)</option>
                                    ))}
                                </select>
                                {checkoutForm.errors.book_id && <p className="text-xs text-brand-error mt-0.5">{checkoutForm.errors.book_id}</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Select Borrower Member</label>
                                <select
                                    required
                                    value={checkoutForm.data.member_id}
                                    onChange={e => checkoutForm.setData('member_id', e.target.value)}
                                    className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none"
                                >
                                    <option value="">-- Choose Member --</option>
                                    {members.map((m) => (
                                        <option key={m.id} value={m.id}>{m.name}</option>
                                    ))}
                                </select>
                                {checkoutForm.errors.member_id && <p className="text-xs text-brand-error mt-0.5">{checkoutForm.errors.member_id}</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Borrowing Duration (Days)</label>
                                <input
                                    type="number"
                                    required
                                    min="1"
                                    max="30"
                                    value={checkoutForm.data.duration_days}
                                    onChange={e => checkoutForm.setData('duration_days', parseInt(e.target.value) || 14)}
                                    className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none"
                                />
                                {checkoutForm.errors.duration_days && <p className="text-xs text-brand-error mt-0.5">{checkoutForm.errors.duration_days}</p>}
                            </div>

                            <div className="flex gap-2 pt-2">
                                <button
                                    type="submit"
                                    disabled={checkoutForm.processing}
                                    className="flex-1 py-2.5 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg font-semibold text-sm shadow-sm transition-all"
                                >
                                    Confirm Checkout
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsCheckoutModalOpen(false)}
                                    className="px-4 py-2.5 border border-brand-surface-container hover:bg-brand-surface-low text-brand-on-surface rounded-lg font-medium text-sm transition-all"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </LibraryLayout>
    );
}
