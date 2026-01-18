import React, { useState, useEffect } from 'react';
import api from '@/services/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X, Upload, Save } from 'lucide-react';

interface DesignEditorProps {
    design?: any;
    onClose: () => void;
    onSuccess: () => void;
}

export const DesignEditor: React.FC<DesignEditorProps> = ({ design, onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        category: 'Saree',
        featured: false,
    });
    const [thumbnail, setThumbnail] = useState<File | null>(null);
    const [gallery, setGallery] = useState<File[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (design) {
            setFormData({
                title: design.title,
                description: design.description,
                price: design.price.toString(),
                category: design.category,
                featured: design.featured
            });
        }
    }, [design]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();
            data.append('title', formData.title);
            data.append('description', formData.description);
            data.append('price', formData.price);
            data.append('category', formData.category);
            data.append('featured', String(formData.featured));

            if (thumbnail) {
                data.append('thumbnail', thumbnail);
            }

            if (gallery.length > 0) {
                gallery.forEach((file) => {
                    data.append('images', file);
                });
            }

            if (design) {
                await api.put(`/designs/${design.id}`, data);
            } else {
                await api.post('/designs', data);
            }
            onSuccess();
        } catch (error) {
            console.error('Failed to save design', error);
            alert('Failed to save design');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl my-8">
                <div className="flex items-center justify-between p-6 border-b">
                    <h3 className="font-playfair text-xl font-bold">
                        {design ? 'Edit Design' : 'Add New Design'}
                    </h3>
                    <button onClick={onClose}><X className="w-5 h-5 text-gray-400 hover:text-gray-900" /></button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                                <Input
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                <select
                                    className="w-full border rounded-md p-2 bg-white"
                                    value={formData.category}
                                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                                >
                                    {['Saree', 'Dress', 'Neck', 'Patches'].map(c => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                                <Input
                                    type="number"
                                    value={formData.price}
                                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="block text-sm font-medium text-gray-700">Thumbnail Image</label>
                            <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center hover:bg-gray-50 transition-colors">
                                <input
                                    type="file"
                                    onChange={e => e.target.files?.[0] && setThumbnail(e.target.files[0])}
                                    className="hidden"
                                    id="thumbnail-upload"
                                    accept="image/*"
                                />
                                <label htmlFor="thumbnail-upload" className="cursor-pointer flex flex-col items-center gap-2">
                                    <Upload className="w-8 h-8 text-gray-400" />
                                    <span className="text-sm text-gray-500">
                                        {thumbnail ? thumbnail.name : 'Click to Upload Thumbnail'}
                                    </span>
                                </label>
                            </div>

                            {/* Current Image Preview for Edit Mode */}
                            {design && design.thumbnail && !thumbnail && (
                                <div className="mt-2 text-xs text-gray-400">
                                    Current: <a href={`http://localhost:5000${design.thumbnail}`} target="_blank" className="text-blue-500 underline">View Image</a>
                                </div>
                            )}

                            <div className="flex items-center gap-2 mt-4">
                                <input
                                    type="checkbox"
                                    id="featured"
                                    checked={formData.featured}
                                    onChange={e => setFormData({ ...formData, featured: e.target.checked })}
                                    className="w-4 h-4 rounded border-gray-300 text-romantic-burgundy focus:ring-romantic-burgundy"
                                />
                                <label htmlFor="featured" className="text-sm font-medium text-gray-700">Mark as Featured</label>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                            className="w-full border rounded-md p-3 min-h-[100px] focus:outline-none focus:ring-1 focus:ring-romantic-burgundy"
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-6 border-t">
                        <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                        <Button
                            type="submit"
                            className="bg-romantic-burgundy text-white hover:bg-romantic-secondary"
                            disabled={loading}
                        >
                            <Save className="w-4 h-4 mr-2" />
                            {loading ? 'Saving...' : 'Save Design'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};
