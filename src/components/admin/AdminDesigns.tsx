import React, { useEffect, useState } from 'react';
import api from '@/services/api';
import { Button } from '@/components/ui/button';
import { Plus, Edit2, Trash2, Tag, Star } from 'lucide-react';
import { DesignEditor } from './DesignEditor';

export const AdminDesigns = () => {
    const [designs, setDesigns] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isEditorOpen, setIsEditorOpen] = useState(false);
    const [editingDesign, setEditingDesign] = useState<any>(null);

    const fetchDesigns = async () => {
        try {
            setLoading(true);
            const response = await api.get('/designs'); // This is public locally but protected in usage context 
            setDesigns(response.data);
        } catch (error) {
            console.error('Failed to fetch designs', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDesigns();
    }, []);

    const handleDelete = async (id: string) => {
        if (!window.confirm('Are you sure you want to delete this design?')) return;
        try {
            await api.delete(`/designs/${id}`);
            fetchDesigns();
        } catch (error) {
            alert('Failed to delete design');
        }
    };

    const handleEdit = (design: any) => {
        setEditingDesign(design);
        setIsEditorOpen(true);
    };

    const handleAdd = () => {
        setEditingDesign(null);
        setIsEditorOpen(true);
    };

    const handleSaveSuccess = () => {
        setIsEditorOpen(false);
        setEditingDesign(null);
        fetchDesigns();
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-playfair font-bold text-gray-900">Designs</h2>
                <Button onClick={handleAdd} className="bg-romantic-burgundy hover:bg-romantic-secondary text-white">
                    <Plus className="w-4 h-4 mr-2" /> Add Design
                </Button>
            </div>

            {loading ? (
                <div>Loading...</div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="p-4 font-medium text-gray-500 text-sm">Image</th>
                                <th className="p-4 font-medium text-gray-500 text-sm">Title</th>
                                <th className="p-4 font-medium text-gray-500 text-sm">Category</th>
                                <th className="p-4 font-medium text-gray-500 text-sm">Price</th>
                                <th className="p-4 font-medium text-gray-500 text-sm">Status</th>
                                <th className="p-4 font-medium text-gray-500 text-sm text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {designs.map((design) => (
                                <tr key={design.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="p-4">
                                        {design.thumbnail ? (
                                            <img
                                                src={`http://localhost:5000${design.thumbnail}`}
                                                alt={design.title}
                                                className="w-12 h-12 object-cover rounded-md bg-gray-100"
                                            />
                                        ) : (
                                            <div className="w-12 h-12 bg-gray-100 rounded-md flex items-center justify-center text-gray-400 font-xs">No Img</div>
                                        )}
                                    </td>
                                    <td className="p-4 font-medium text-gray-900">
                                        {design.title}
                                        {design.featured && <Star className="w-3 h-3 text-yellow-500 inline ml-2" fill="currentColor" />}
                                    </td>
                                    <td className="p-4">
                                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                            <Tag className="w-3 h-3 mr-1" />
                                            {design.category}
                                        </span>
                                    </td>
                                    <td className="p-4 font-inter text-sm">
                                        {design.price > 0 ? `₹${design.price}` : 'Free'}
                                    </td>
                                    <td className="p-4">
                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${design.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                            {design.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right space-x-2">
                                        <button onClick={() => handleEdit(design)} className="p-2 text-gray-400 hover:text-romantic-burgundy transition-colors">
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <button onClick={() => handleDelete(design.id)} className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {designs.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="p-8 text-center text-gray-400">
                                        No designs found. Create your first one!
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {isEditorOpen && (
                <DesignEditor
                    design={editingDesign}
                    onClose={() => setIsEditorOpen(false)}
                    onSuccess={handleSaveSuccess}
                />
            )}
        </div>
    );
};
