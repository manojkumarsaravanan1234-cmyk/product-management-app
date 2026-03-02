import React, { useState, useEffect } from 'react';
import type { Product } from '../api/productApi';
import { X } from 'lucide-react';

interface ProductFormProps {
    product?: Product | null;
    onSave: (data: Omit<Product, 'id' | 'created_at'>) => void;
    onClose: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ product, onSave, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        price: 0,
        stock: 0,
    });

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name,
                price: Number(product.price),
                stock: product.stock,
            });
        }
    }, [product]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg-dark/80 backdrop-blur-md p-4 animate-fade-in">
            <div className="glass-card w-full max-w-lg p-8 shadow-2xl overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-teal-500"></div>

                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-1">{product ? 'Update Inventory' : 'Add New Item'}</h2>
                        <p className="text-text-muted text-sm px-1">Specify the details of the product below</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/10 rounded-xl transition-all text-text-muted hover:text-danger"
                    >
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-text-muted ml-1">Product Designation</label>
                        <input
                            type="text"
                            required
                            placeholder="e.g. Quantum Processor X1"
                            className="input-glass w-full h-12"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-text-muted ml-1">Unit Price ($)</label>
                            <input
                                type="number"
                                step="0.01"
                                required
                                min="0"
                                placeholder="0.00"
                                className="input-glass w-full h-12 font-mono"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-text-muted ml-1">Stock Level</label>
                            <input
                                type="number"
                                required
                                min="0"
                                placeholder="0"
                                className="input-glass w-full h-12 font-mono"
                                value={formData.stock}
                                onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) })}
                            />
                        </div>
                    </div>
                    <div className="flex gap-4 pt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 h-12 px-6 border border-white/10 rounded-xl hover:bg-white/5 font-semibold transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-[2] h-12 btn-primary justify-center"
                        >
                            {product ? 'Save Changes' : 'Initialize Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProductForm;
