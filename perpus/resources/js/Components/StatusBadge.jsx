import React from 'react';

export default function StatusBadge({ status }) {
    let classes = "";
    
    switch (status) {
        // Book Availability States
        case 'Available':
        case 'Returned':
            classes = "bg-teal-50 text-brand-primary border border-teal-200";
            break;
        case 'Reserved':
        case 'Active':
            classes = "bg-amber-50 text-amber-700 border border-amber-200";
            break;
        case 'Overdue':
            classes = "bg-brand-error-container text-brand-error border border-red-200";
            break;
            
        // Member Account Status
        case 'Suspended':
            classes = "bg-brand-error-container text-brand-error border border-red-200";
            break;
            
        // Member Types
        case 'Faculty':
            // Deep Teal background with white text
            classes = "bg-brand-primary text-white";
            break;
        case 'Student':
            // Slate-100 background with Slate-700 text
            classes = "bg-gray-100 text-gray-700 border border-gray-200";
            break;
        case 'External':
            // Thin border with grey text
            classes = "bg-white text-gray-600 border border-gray-200";
            break;
            
        default:
            classes = "bg-gray-100 text-gray-800 border border-gray-200";
    }

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${classes}`}>
            {status}
        </span>
    );
}
