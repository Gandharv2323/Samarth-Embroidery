import React, { useEffect, useState } from 'react';
import api from '@/services/api';

export const AdminDashboard = () => {
    const [stats, setStats] = useState({ totalDesigns: 0, activeDesigns: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/designs/stats');
                setStats(response.data);
            } catch (error) {
                console.error('Failed to fetch stats', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    return (
        <div>
            <h2 className="text-3xl font-playfair font-bold text-gray-900 mb-6">Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium uppercase">Total Designs</h3>
                    <p className="text-3xl font-bold text-romantic-burgundy mt-2">
                        {loading ? '...' : stats.totalDesigns}
                    </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium uppercase">Active Designs</h3>
                    <p className="text-3xl font-bold text-green-600 mt-2">
                        {loading ? '...' : stats.activeDesigns}
                    </p>
                </div>
                {/* More stats can be fetched via API later */}
            </div>

            <div className="mt-12 p-8 bg-white rounded-xl shadow-sm text-center border border-dashed border-gray-300">
                <p className="text-gray-500">Welcome to your new Control Panel.</p>
                <p className="text-gray-400 text-sm mt-2">Select "Designs" from the sidebar to manage your content.</p>
            </div>
        </div>
    );
};
