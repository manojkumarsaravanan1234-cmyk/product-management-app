import React from 'react';
import type { Product, PaginationData } from '../api/productApi';
import { Edit, Trash2, ChevronLeft, ChevronRight, Package } from 'lucide-react';

interface ProductTableProps {
    products: Product[];
    pagination: PaginationData;
    onPageChange: (page: number) => void;
    onEdit: (product: Product) => void;
    onDelete: (id: number) => void;
    onSort: (column: string) => void;
    sortBy: string;
    sortOrder: 'ASC' | 'DESC';
}

const ProductTable: React.FC<ProductTableProps> = ({
    products,
    pagination,
    onPageChange,
    onEdit,
    onDelete,
    onSort,
    sortBy,
    sortOrder
}) => {
    const SortIcon = ({ column }: { column: string }) => {
        if (sortBy !== column) return null;
        return <span className="ml-1 text-primary">{sortOrder === 'ASC' ? '↑' : '↓'}</span>;
    };
    return (
        <div className="overflow-x-auto">
            <table className="table-container">
                <thead>
                    <tr className="table-header">
                        <th onClick={() => onSort('name')} className="table-cell cursor-pointer hover:text-white transition-all text-left">
                            <div className="flex items-center gap-2">
                                Name <SortIcon column="name" />
                            </div>
                        </th>
                        <th onClick={() => onSort('price')} className="table-cell cursor-pointer hover:text-white transition-all text-left">
                            <div className="flex items-center gap-2">
                                Price <SortIcon column="price" />
                            </div>
                        </th>
                        <th onClick={() => onSort('stock')} className="table-cell cursor-pointer hover:text-white transition-all text-left">
                            <div className="flex items-center gap-2">
                                Stock <SortIcon column="stock" />
                            </div>
                        </th>
                        <th onClick={() => onSort('created_at')} className="table-cell cursor-pointer hover:text-white transition-all text-left">
                            <div className="flex items-center gap-2">
                                Created At <SortIcon column="created_at" />
                            </div>
                        </th>
                        <th className="table-cell text-left">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.length === 0 ? (
                        <tr>
                            <td colSpan={5} className="table-cell text-center py-20 text-slate-400">
                                <div className="flex flex-col items-center gap-3">
                                    <Package size={48} className="opacity-20" />
                                    <p className="text-lg font-medium opacity-60">No products available in inventory.</p>
                                </div>
                            </td>
                        </tr>
                    ) : (
                        products.map((product) => (
                            <tr key={product.id} className="group transition-colors">
                                <td className="table-cell font-bold text-white tracking-tight">{product.name}</td>
                                <td className="table-cell font-mono text-indigo-300 font-semibold">
                                    ${Number(product.price).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                </td>
                                <td className="table-cell">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${product.stock > 10 ? 'bg-success shadow-[0_0_8px_var(--success)]' : 'bg-danger shadow-[0_0_8px_var(--danger)]'}`}></div>
                                        <span className={`font-medium ${product.stock > 10 ? 'text-success' : 'text-danger'}`}>
                                            {product.stock} units
                                        </span>
                                    </div>
                                </td>
                                <td className="table-cell text-text-muted text-sm font-medium">
                                    {new Date(product.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                </td>
                                <td className="table-cell">
                                    <div className="flex gap-1">
                                        <button
                                            onClick={() => onEdit(product)}
                                            className="p-3 hover:bg-indigo-500/10 rounded-xl text-indigo-400 hover:text-indigo-300 transition-all"
                                            aria-label="Edit"
                                        >
                                            <Edit size={20} />
                                        </button>
                                        <button
                                            onClick={() => onDelete(product.id)}
                                            className="p-3 hover:bg-rose-500/10 rounded-xl text-rose-400 hover:text-rose-300 transition-all"
                                            aria-label="Delete"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            {/* Pagination */}
            <div className="flex items-center justify-between px-6 py-5 bg-white/[0.02] border-t border-white/5">
                <span className="text-sm font-semibold text-text-muted">
                    Displaying Page <span className="text-white">{pagination.currentPage}</span> of <span className="text-white">{pagination.totalPages}</span>
                </span>
                <div className="flex gap-3">
                    <button
                        onClick={() => onPageChange(pagination.currentPage - 1)}
                        disabled={pagination.currentPage === 1}
                        className="p-3 bg-white/5 hover:bg-white/10 rounded-xl disabled:opacity-20 disabled:cursor-not-allowed transition-all border border-white/5"
                    >
                        <ChevronLeft size={22} />
                    </button>
                    <button
                        onClick={() => onPageChange(pagination.currentPage + 1)}
                        disabled={pagination.currentPage === pagination.totalPages || pagination.totalPages === 0}
                        className="p-3 bg-white/5 hover:bg-white/10 rounded-xl disabled:opacity-20 disabled:cursor-not-allowed transition-all border border-white/5"
                    >
                        <ChevronRight size={22} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductTable;
