import React from 'react';

export default function StatsCard({ title, value, icon, description, statusColor }) {
    // Determine card styling based on custom intent
    let accentBarColor = "bg-brand-primary";
    if (statusColor === 'warning') accentBarColor = "bg-amber-500";
    if (statusColor === 'error') accentBarColor = "bg-brand-error";
    if (statusColor === 'info') accentBarColor = "bg-blue-500";

    return (
        <div className="bg-white rounded-lg border border-brand-surface-container relative overflow-hidden transition-all duration-200 hover:shadow-md flex flex-col justify-between p-6">
            {/* Top Indicator bar */}
            <div className={`absolute top-0 left-0 right-0 h-1 ${accentBarColor}`} />

            <div className="flex justify-between items-start">
                <div>
                    <p className="text-xs font-semibold text-brand-on-surface-variant uppercase tracking-wider">{title}</p>
                    <h3 className="text-3xl font-bold mt-2 text-brand-on-surface tracking-tight">{value}</h3>
                </div>
                <div className="p-3 bg-brand-surface-low text-brand-on-surface-variant rounded-lg border border-brand-surface-container">
                    {icon}
                </div>
            </div>

            {description && (
                <div className="mt-4 pt-3 border-t border-brand-surface-container">
                    <p className="text-xs text-brand-on-surface-variant font-medium flex items-center">
                        {description}
                    </p>
                </div>
            )}
        </div>
    );
}
