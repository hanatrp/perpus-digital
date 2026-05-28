import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import LibraryLayout from '@/Layouts/LibraryLayout';
import StatusBadge from '@/Components/StatusBadge';

export default function Index({ books, categories, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [category, setCategory] = useState(filters.category || '');
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingBook, setEditingBook] = useState(null);

    // Form Hook for Create
    const createForm = useForm({
        title: '',
        author: '',
        isbn: '',
        category: '',
        copies_total: 1,
        cover_url: '',
        description: '',
    });

    // Form Hook for Edit
    const editForm = useForm({
        title: '',
        author: '',
        isbn: '',
        category: '',
        copies_total: 1,
        cover_url: '',
        description: '',
    });

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        router.get(route('books.index'), { search, category }, { preserveState: true });
    };

    const handleCategoryChange = (e) => {
        setCategory(e.target.value);
        router.get(route('books.index'), { search, category: e.target.value }, { preserveState: true });
    };

    const handleCreateSubmit = (e) => {
        e.preventDefault();
        createForm.post(route('books.store'), {
            onSuccess: () => {
                setIsCreateModalOpen(false);
                createForm.reset();
            }
        });
    };

    const openEditModal = (book) => {
        setEditingBook(book);
        editForm.setData({
            title: book.title,
            author: book.author,
            isbn: book.isbn,
            category: book.category,
            copies_total: book.copies_total,
            cover_url: book.cover_url || '',
            description: book.description || '',
        });
        setIsEditModalOpen(true);
    };

    const handleEditSubmit = (e) => {
        e.preventDefault();
        editForm.put(route('books.update', editingBook.id), {
            onSuccess: () => {
                setIsEditModalOpen(false);
                setEditingBook(null);
                editForm.reset();
            }
        });
    };

    const handleDelete = (bookId) => {
        if (confirm('Are you sure you want to delete this book? This will clear all transactions for this book too.')) {
            router.delete(route('books.destroy', bookId));
        }
    };

    return (
        <LibraryLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-brand-on-surface">Book Inventory</h1>
                        <p className="text-sm text-brand-on-surface-variant mt-1">Manage database records for cataloged library items.</p>
                    </div>
                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="px-4 py-2.5 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg font-semibold text-sm shadow-sm transition-all flex items-center gap-2 self-start"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                        </svg>
                        Add New Book
                    </button>
                </div>
            }
        >
            <Head title="Manage Books" />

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
                            placeholder="Search title, author, isbn..."
                            className="w-full pl-9 pr-4 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface placeholder-gray-400 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/10 transition-all"
                        />
                    </div>
                    <button type="submit" className="px-4 py-2 bg-brand-surface-low hover:bg-brand-surface-container border border-brand-surface-container text-brand-on-surface rounded-lg text-sm font-semibold transition-all">
                        Search
                    </button>
                </form>

                <div className="w-full md:w-48">
                    <select
                        value={category}
                        onChange={handleCategoryChange}
                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/10 transition-all font-medium"
                    >
                        <option value="">All Categories</option>
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Inventory Table */}
            <div className="bg-white border border-brand-surface-container rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                        <thead>
                            <tr className="bg-brand-surface-low text-brand-on-surface-variant font-semibold border-b border-brand-surface-container">
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Book Details</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">ISBN</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Category</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-center">Stock Copies</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-brand-surface-container">
                            {books.data.length > 0 ? (
                                books.data.map((book) => (
                                    <tr key={book.id} className="hover:bg-brand-surface-low/30 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-14 bg-brand-surface-low rounded border border-brand-surface-container shrink-0 overflow-hidden flex items-center justify-center">
                                                    {book.cover_url ? (
                                                        <img src={book.cover_url} alt="" className="w-full h-full object-cover" />
                                                    ) : (
                                                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                                        </svg>
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-brand-on-surface leading-snug line-clamp-1">{book.title}</p>
                                                    <p className="text-xs text-brand-on-surface-variant mt-0.5">by {book.author}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-mono text-xs text-brand-on-surface-variant">{book.isbn}</td>
                                        <td className="px-6 py-4">
                                            <span className="inline-block px-2.5 py-0.5 bg-brand-surface-low border border-brand-surface-container rounded-full text-xs font-semibold text-brand-primary uppercase">
                                                {book.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="font-bold text-brand-on-surface">{book.copies_available}</span>
                                            <span className="text-brand-on-surface-variant"> / {book.copies_total}</span>
                                        </td>
                                        <td className="px-6 py-4 text-right space-x-2">
                                            <button
                                                onClick={() => openEditModal(book)}
                                                className="px-2.5 py-1.5 border border-brand-surface-container hover:bg-brand-surface-low text-brand-primary rounded-lg text-xs font-semibold transition-all inline-flex items-center gap-1"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(book.id)}
                                                className="px-2.5 py-1.5 border border-red-200 hover:bg-brand-error-container text-brand-error rounded-lg text-xs font-semibold transition-all inline-flex items-center gap-1"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-brand-on-surface-variant font-medium">
                                        No inventory books recorded.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {books.links && books.links.length > 3 && (
                    <div className="p-4 border-t border-brand-surface-container flex items-center justify-center gap-1 bg-brand-surface-low/20">
                        {books.links.map((link, idx) => {
                            if (link.url === null) return null;
                            return (
                                <button
                                    key={idx}
                                    onClick={() => router.get(link.url, { search, category }, { preserveState: true })}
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

            {/* Create Book Modal */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
                    <div className="bg-white border border-brand-surface-container rounded-xl max-w-lg w-full p-6 shadow-2xl animate-scale-up relative">
                        <h2 className="text-xl font-bold text-brand-on-surface mb-4">Add New Catalog Book</h2>
                        <form onSubmit={handleCreateSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Book Title</label>
                                    <input
                                        type="text"
                                        required
                                        value={createForm.data.title}
                                        onChange={e => createForm.setData('title', e.target.value)}
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary"
                                    />
                                    {createForm.errors.title && <p className="text-xs text-brand-error mt-0.5">{createForm.errors.title}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Author</label>
                                    <input
                                        type="text"
                                        required
                                        value={createForm.data.author}
                                        onChange={e => createForm.setData('author', e.target.value)}
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary"
                                    />
                                    {createForm.errors.author && <p className="text-xs text-brand-error mt-0.5">{createForm.errors.author}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">ISBN Identifier</label>
                                    <input
                                        type="text"
                                        required
                                        value={createForm.data.isbn}
                                        onChange={e => createForm.setData('isbn', e.target.value)}
                                        placeholder="e.g. 978-3-16-148410-0"
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary"
                                    />
                                    {createForm.errors.isbn && <p className="text-xs text-brand-error mt-0.5">{createForm.errors.isbn}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Category</label>
                                    <input
                                        type="text"
                                        required
                                        value={createForm.data.category}
                                        onChange={e => createForm.setData('category', e.target.value)}
                                        placeholder="e.g. Computer Science"
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary"
                                    />
                                    {createForm.errors.category && <p className="text-xs text-brand-error mt-0.5">{createForm.errors.category}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Stock Copies</label>
                                    <input
                                        type="number"
                                        required
                                        min="1"
                                        value={createForm.data.copies_total}
                                        onChange={e => createForm.setData('copies_total', parseInt(e.target.value) || 1)}
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary"
                                    />
                                    {createForm.errors.copies_total && <p className="text-xs text-brand-error mt-0.5">{createForm.errors.copies_total}</p>}
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Cover Image URL</label>
                                    <input
                                        type="url"
                                        value={createForm.data.cover_url}
                                        onChange={e => createForm.setData('cover_url', e.target.value)}
                                        placeholder="https://example.com/cover.jpg"
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary"
                                    />
                                    {createForm.errors.cover_url && <p className="text-xs text-brand-error mt-0.5">{createForm.errors.cover_url}</p>}
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Short Description</label>
                                    <textarea
                                        rows="3"
                                        value={createForm.data.description}
                                        onChange={e => createForm.setData('description', e.target.value)}
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary"
                                    />
                                    {createForm.errors.description && <p className="text-xs text-brand-error mt-0.5">{createForm.errors.description}</p>}
                                </div>
                            </div>

                            <div className="flex gap-2 pt-2">
                                <button
                                    type="submit"
                                    disabled={createForm.processing}
                                    className="flex-1 py-2.5 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg font-semibold text-sm shadow-sm transition-all"
                                >
                                    Create Record
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsCreateModalOpen(false)}
                                    className="px-4 py-2.5 border border-brand-surface-container hover:bg-brand-surface-low text-brand-on-surface rounded-lg font-medium text-sm transition-all"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Book Modal */}
            {isEditModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
                    <div className="bg-white border border-brand-surface-container rounded-xl max-w-lg w-full p-6 shadow-2xl animate-scale-up relative">
                        <h2 className="text-xl font-bold text-brand-on-surface mb-4">Edit Book Details</h2>
                        <form onSubmit={handleEditSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Book Title</label>
                                    <input
                                        type="text"
                                        required
                                        value={editForm.data.title}
                                        onChange={e => editForm.setData('title', e.target.value)}
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary"
                                    />
                                    {editForm.errors.title && <p className="text-xs text-brand-error mt-0.5">{editForm.errors.title}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Author</label>
                                    <input
                                        type="text"
                                        required
                                        value={editForm.data.author}
                                        onChange={e => editForm.setData('author', e.target.value)}
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary"
                                    />
                                    {editForm.errors.author && <p className="text-xs text-brand-error mt-0.5">{editForm.errors.author}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">ISBN Identifier</label>
                                    <input
                                        type="text"
                                        required
                                        value={editForm.data.isbn}
                                        onChange={e => editForm.setData('isbn', e.target.value)}
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary"
                                    />
                                    {editForm.errors.isbn && <p className="text-xs text-brand-error mt-0.5">{editForm.errors.isbn}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Category</label>
                                    <input
                                        type="text"
                                        required
                                        value={editForm.data.category}
                                        onChange={e => editForm.setData('category', e.target.value)}
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary"
                                    />
                                    {editForm.errors.category && <p className="text-xs text-brand-error mt-0.5">{editForm.errors.category}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Stock Copies</label>
                                    <input
                                        type="number"
                                        required
                                        min="1"
                                        value={editForm.data.copies_total}
                                        onChange={e => editForm.setData('copies_total', parseInt(e.target.value) || 1)}
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary"
                                    />
                                    {editForm.errors.copies_total && <p className="text-xs text-brand-error mt-0.5">{editForm.errors.copies_total}</p>}
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Cover Image URL</label>
                                    <input
                                        type="url"
                                        value={editForm.data.cover_url}
                                        onChange={e => editForm.setData('cover_url', e.target.value)}
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary"
                                    />
                                    {editForm.errors.cover_url && <p className="text-xs text-brand-error mt-0.5">{editForm.errors.cover_url}</p>}
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Short Description</label>
                                    <textarea
                                        rows="3"
                                        value={editForm.data.description}
                                        onChange={e => editForm.setData('description', e.target.value)}
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary"
                                    />
                                    {editForm.errors.description && <p className="text-xs text-brand-error mt-0.5">{editForm.errors.description}</p>}
                                </div>
                            </div>

                            <div className="flex gap-2 pt-2">
                                <button
                                    type="submit"
                                    disabled={editForm.processing}
                                    className="flex-1 py-2.5 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg font-semibold text-sm shadow-sm transition-all"
                                >
                                    Save Changes
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsEditModalOpen(false);
                                        setEditingBook(null);
                                    }}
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
