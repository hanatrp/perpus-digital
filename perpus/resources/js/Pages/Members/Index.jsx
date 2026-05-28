import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import LibraryLayout from '@/Layouts/LibraryLayout';
import StatusBadge from '@/Components/StatusBadge';

export default function Index({ members, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [type, setType] = useState(filters.type || '');
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingMember, setEditingMember] = useState(null);

    // Form Hook for Create
    const createForm = useForm({
        name: '',
        email: '',
        type: 'Student',
        status: 'Active',
    });

    // Form Hook for Edit
    const editForm = useForm({
        name: '',
        email: '',
        type: 'Student',
        status: 'Active',
    });

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        router.get(route('members.index'), { search, type }, { preserveState: true });
    };

    const handleTypeChange = (e) => {
        setType(e.target.value);
        router.get(route('members.index'), { search, type: e.target.value }, { preserveState: true });
    };

    const handleCreateSubmit = (e) => {
        e.preventDefault();
        createForm.post(route('members.store'), {
            onSuccess: () => {
                setIsCreateModalOpen(false);
                createForm.reset();
            }
        });
    };

    const openEditModal = (member) => {
        setEditingMember(member);
        editForm.setData({
            name: member.name,
            email: member.email,
            type: member.type,
            status: member.status,
        });
        setIsEditModalOpen(true);
    };

    const handleEditSubmit = (e) => {
        e.preventDefault();
        editForm.put(route('members.update', editingMember.id), {
            onSuccess: () => {
                setIsEditModalOpen(false);
                setEditingMember(null);
                editForm.reset();
            }
        });
    };

    const handleDelete = (memberId) => {
        if (confirm('Are you sure you want to delete this member? All their borrowings will be deleted as well.')) {
            router.delete(route('members.destroy', memberId));
        }
    };

    return (
        <LibraryLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-brand-on-surface">Library Members</h1>
                        <p className="text-sm text-brand-on-surface-variant mt-1">Manage database records for faculty, students, and external members.</p>
                    </div>
                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="px-4 py-2.5 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg font-semibold text-sm shadow-sm transition-all flex items-center gap-2 self-start"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
                        </svg>
                        Add New Member
                    </button>
                </div>
            }
        >
            <Head title="Manage Members" />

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
                            placeholder="Search member name or email..."
                            className="w-full pl-9 pr-4 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface placeholder-gray-400 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/10 transition-all"
                        />
                    </div>
                    <button type="submit" className="px-4 py-2 bg-brand-surface-low hover:bg-brand-surface-container border border-brand-surface-container text-brand-on-surface rounded-lg text-sm font-semibold transition-all">
                        Search
                    </button>
                </form>

                <div className="w-full md:w-48">
                    <select
                        value={type}
                        onChange={handleTypeChange}
                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/10 transition-all font-medium"
                    >
                        <option value="">All Types</option>
                        <option value="Faculty">Faculty</option>
                        <option value="Student">Student</option>
                        <option value="External">External</option>
                    </select>
                </div>
            </div>

            {/* Inventory Table */}
            <div className="bg-white border border-brand-surface-container rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                        <thead>
                            <tr className="bg-brand-surface-low text-brand-on-surface-variant font-semibold border-b border-brand-surface-container">
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Member</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Email Address</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Membership Type</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-brand-surface-container">
                            {members.data.length > 0 ? (
                                members.data.map((member) => (
                                    <tr key={member.id} className="hover:bg-brand-surface-low/30 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center font-bold text-sm shrink-0">
                                                    {member.name.charAt(0)}
                                                </div>
                                                <span className="font-bold text-brand-on-surface leading-snug">{member.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-brand-on-surface-variant font-medium">{member.email}</td>
                                        <td className="px-6 py-4">
                                            <StatusBadge status={member.type} />
                                        </td>
                                        <td className="px-6 py-4">
                                            <StatusBadge status={member.status} />
                                        </td>
                                        <td className="px-6 py-4 text-right space-x-2">
                                            <button
                                                onClick={() => openEditModal(member)}
                                                className="px-2.5 py-1.5 border border-brand-surface-container hover:bg-brand-surface-low text-brand-primary rounded-lg text-xs font-semibold transition-all"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(member.id)}
                                                className="px-2.5 py-1.5 border border-red-200 hover:bg-brand-error-container text-brand-error rounded-lg text-xs font-semibold transition-all"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-brand-on-surface-variant font-medium">
                                        No library members found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {members.links && members.links.length > 3 && (
                    <div className="p-4 border-t border-brand-surface-container flex items-center justify-center gap-1 bg-brand-surface-low/20">
                        {members.links.map((link, idx) => {
                            if (link.url === null) return null;
                            return (
                                <button
                                    key={idx}
                                    onClick={() => router.get(link.url, { search, type }, { preserveState: true })}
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

            {/* Create Member Modal */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
                    <div className="bg-white border border-brand-surface-container rounded-xl max-w-md w-full p-6 shadow-2xl animate-scale-up relative">
                        <h2 className="text-xl font-bold text-brand-on-surface mb-4">Register New Library Member</h2>
                        <form onSubmit={handleCreateSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    value={createForm.data.name}
                                    onChange={e => createForm.setData('name', e.target.value)}
                                    className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary"
                                />
                                {createForm.errors.name && <p className="text-xs text-brand-error mt-0.5">{createForm.errors.name}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Email Address</label>
                                <input
                                    type="email"
                                    required
                                    value={createForm.data.email}
                                    onChange={e => createForm.setData('email', e.target.value)}
                                    placeholder="name@example.com"
                                    className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none focus:border-brand-primary"
                                />
                                {createForm.errors.email && <p className="text-xs text-brand-error mt-0.5">{createForm.errors.email}</p>}
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Membership Type</label>
                                    <select
                                        value={createForm.data.type}
                                        onChange={e => createForm.setData('type', e.target.value)}
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none"
                                    >
                                        <option value="Student">Student</option>
                                        <option value="Faculty">Faculty</option>
                                        <option value="External">External</option>
                                    </select>
                                    {createForm.errors.type && <p className="text-xs text-brand-error mt-0.5">{createForm.errors.type}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Account Status</label>
                                    <select
                                        value={createForm.data.status}
                                        onChange={e => createForm.setData('status', e.target.value)}
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none"
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Suspended">Suspended</option>
                                    </select>
                                    {createForm.errors.status && <p className="text-xs text-brand-error mt-0.5">{createForm.errors.status}</p>}
                                </div>
                            </div>

                            <div className="flex gap-2 pt-2">
                                <button
                                    type="submit"
                                    disabled={createForm.processing}
                                    className="flex-1 py-2.5 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-lg font-semibold text-sm shadow-sm transition-all"
                                >
                                    Register Member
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

            {/* Edit Member Modal */}
            {isEditModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
                    <div className="bg-white border border-brand-surface-container rounded-xl max-w-md w-full p-6 shadow-2xl animate-scale-up relative">
                        <h2 className="text-xl font-bold text-brand-on-surface mb-4">Edit Member Details</h2>
                        <form onSubmit={handleEditSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    value={editForm.data.name}
                                    onChange={e => editForm.setData('name', e.target.value)}
                                    className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none"
                                />
                                {editForm.errors.name && <p className="text-xs text-brand-error mt-0.5">{editForm.errors.name}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Email Address</label>
                                <input
                                    type="email"
                                    required
                                    value={editForm.data.email}
                                    onChange={e => editForm.setData('email', e.target.value)}
                                    className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none"
                                />
                                {editForm.errors.email && <p className="text-xs text-brand-error mt-0.5">{editForm.errors.email}</p>}
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Membership Type</label>
                                    <select
                                        value={editForm.data.type}
                                        onChange={e => editForm.setData('type', e.target.value)}
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none"
                                    >
                                        <option value="Student">Student</option>
                                        <option value="Faculty">Faculty</option>
                                        <option value="External">External</option>
                                    </select>
                                    {editForm.errors.type && <p className="text-xs text-brand-error mt-0.5">{editForm.errors.type}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-brand-on-surface-variant uppercase mb-1">Account Status</label>
                                    <select
                                        value={editForm.data.status}
                                        onChange={e => editForm.setData('status', e.target.value)}
                                        className="w-full px-3 py-2 bg-brand-surface-low border border-brand-surface-container rounded-lg text-sm text-brand-on-surface focus:outline-none"
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Suspended">Suspended</option>
                                    </select>
                                    {editForm.errors.status && <p className="text-xs text-brand-error mt-0.5">{editForm.errors.status}</p>}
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
                                        setEditingMember(null);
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
