import React, { useState, useEffect } from 'react';
import { X, Download, Users, Mail, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { downloadDatabase } from '@/utils/database';

interface AdminDashboardProps {
    isOpen: boolean;
    onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose }) => {
    const [stats, setStats] = useState({ users: 0, newsletter: 0 });
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');

    const ADMIN_PIN = '1234'; // Simple PIN for prototype

    useEffect(() => {
        if (isOpen && isAuthenticated) {
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const newsletter = JSON.parse(localStorage.getItem('newsletter') || '[]');
            setStats({ users: users.length, newsletter: newsletter.length });
        }
    }, [isOpen, isAuthenticated]);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (pin === ADMIN_PIN) {
            setIsAuthenticated(true);
            setError('');
            setPin('');
        } else {
            setError('Invalid PIN');
            setPin('');
        }
    };

    if (!isOpen) return null;

    if (!isAuthenticated) {
        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl p-8 animate-in zoom-in-95 duration-200">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    <div className="text-center mb-6">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Database className="w-6 h-6 text-gray-500" />
                        </div>
                        <h2 className="font-playfair text-2xl font-bold text-gray-900">Admin Access</h2>
                        <p className="text-xs text-gray-500 mt-1">Authorized personnel only</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <input
                                autoFocus
                                type="password"
                                placeholder="Enter Admin PIN"
                                className="w-full text-center text-2xl tracking-widest font-bold py-3 border-b-2 border-gray-200 focus:border-romantic-burgundy focus:outline-none transition-colors"
                                value={pin}
                                onChange={(e) => setPin(e.target.value)}
                                maxLength={4}
                            />
                            {error && <p className="text-red-500 text-xs text-center mt-2">{error}</p>}
                        </div>
                        <Button type="submit" className="w-full bg-romantic-burgundy text-white hover:bg-romantic-secondary">
                            Unlock Dashboard
                        </Button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl p-8 animate-in zoom-in-95 duration-200">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 transition-colors"
                >
                    <X className="w-6 h-6" />
                </button>

                {/* Header */}
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-romantic-burgundy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Database className="w-8 h-8 text-romantic-burgundy" />
                    </div>
                    <h2 className="font-playfair text-3xl font-bold text-romantic-burgundy mb-2">
                        Admin Dashboard
                    </h2>
                    <p className="font-inter text-sm text-gray-500">
                        Manage and export your local data
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-center">
                        <Users className="w-6 h-6 text-romantic-secondary mx-auto mb-2" />
                        <div className="font-playfair text-2xl font-bold text-gray-900">{stats.users}</div>
                        <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">Registered Users</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-center">
                        <Mail className="w-6 h-6 text-romantic-orange mx-auto mb-2" />
                        <div className="font-playfair text-2xl font-bold text-gray-900">{stats.newsletter}</div>
                        <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">Subscribers</div>
                    </div>
                </div>

                {/* Actions */}
                <div className="space-y-3">
                    <Button
                        onClick={() => downloadDatabase('users')}
                        className="w-full bg-white border border-gray-200 text-gray-900 hover:bg-gray-50 h-auto py-4 justify-between group"
                    >
                        <span className="flex items-center gap-3">
                            <span className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-green-700">
                                <Users className="w-4 h-4" />
                            </span>
                            <span className="font-semibold">Export User Data (Excel/CSV)</span>
                        </span>
                        <Download className="w-5 h-5 text-gray-400 group-hover:text-gray-900 transition-colors" />
                    </Button>

                    <Button
                        onClick={() => downloadDatabase('newsletter')}
                        className="w-full bg-white border border-gray-200 text-gray-900 hover:bg-gray-50 h-auto py-4 justify-between group"
                    >
                        <span className="flex items-center gap-3">
                            <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-700">
                                <Mail className="w-4 h-4" />
                            </span>
                            <span className="font-semibold">Export Newsletter Data (Excel/CSV)</span>
                        </span>
                        <Download className="w-5 h-5 text-gray-400 group-hover:text-gray-900 transition-colors" />
                    </Button>
                </div>

                <div className="mt-6 text-center">
                    <p className="text-xs text-gray-400">
                        Data is stored locally in your browser. Clearing cache will remove this data.
                    </p>
                </div>
            </div>
        </div>
    );
};
