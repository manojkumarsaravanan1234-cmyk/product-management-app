import React, { useState, useEffect } from 'react';
import { Plus, Search, Package, RefreshCw } from 'lucide-react';
import { productApi } from './api/productApi';
import type { Product, PaginationData } from './api/productApi';
import ProductTable from './components/ProductTable';
import ProductForm from './components/ProductForm';
import DeleteModal from './components/DeleteModal';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<PaginationData>({
    totalItems: 0,
    totalPages: 0,
    currentPage: 1,
    limit: 10,
  });
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('DESC');

  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const fetchProducts = async (page = 1, searchQuery = search, sort = sortBy, order = sortOrder) => {
    setLoading(true);
    try {
      const data = await productApi.getAll(page, 10, searchQuery, sort, order);
      setProducts(data.products);
      setPagination(data.pagination);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts(1, search, sortBy, sortOrder);
    }, 500); // Debounce search
    return () => clearTimeout(timer);
  }, [search, sortBy, sortOrder]);

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'ASC' ? 'DESC' : 'ASC');
    } else {
      setSortBy(column);
      setSortOrder('ASC');
    }
  };

  const handleSaveProduct = async (data: Omit<Product, 'id' | 'created_at'>) => {
    try {
      if (editingProduct) {
        // Optimistic UI update for Edit
        setProducts(prev => prev.map(p => p.id === editingProduct.id ? { ...p, ...data } : p));
        await productApi.update(editingProduct.id, data);
      } else {
        await productApi.create(data);
        fetchProducts(1); // Fetch first page for new product
      }
      setIsFormOpen(false);
      setEditingProduct(null);
      if (editingProduct) fetchProducts(pagination.currentPage);
    } catch (error) {
      console.error('Failed to save product:', error);
      fetchProducts(pagination.currentPage); // Revert on failure
    }
  };

  const handleDeleteProduct = async () => {
    if (deletingId) {
      const originalProducts = [...products];
      try {
        // Optimistic UI update for Delete
        setProducts(prev => prev.filter(p => p.id !== deletingId));
        await productApi.delete(deletingId);
        setDeletingId(null);
        fetchProducts(pagination.currentPage);
      } catch (error) {
        console.error('Failed to delete product:', error);
        setProducts(originalProducts); // Revert
      }
    }
  };

  return (
    <div className="min-h-screen p-6 md:p-12 max-w-7xl mx-auto animate-slide-up">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-5">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-4 rounded-3xl shadow-2xl shadow-indigo-500/20">
            <Package className="text-white" size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white mb-1">Inventory Management</h1>
            <p className="text-text-muted font-medium">Manage your stock with precision and intelligence</p>
          </div>
        </div>

        <div className="flex flex-wrap md:flex-nowrap items-center gap-4">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              className="input-glass w-full pl-12 h-12 text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            onClick={() => {
              setEditingProduct(null);
              setIsFormOpen(true);
            }}
            className="btn-primary h-12"
          >
            <Plus size={20} />
            <span className="font-bold">Add Product</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative">
        <div className="glass-card overflow-hidden">
          {loading && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-bg-dark/40 backdrop-blur-md">
              <div className="flex flex-col items-center gap-4">
                <RefreshCw className="animate-spin text-primary" size={40} />
                <span className="text-sm font-semibold text-primary animate-pulse">Syncing Database...</span>
              </div>
            </div>
          )}

          <ProductTable
            products={products}
            pagination={pagination}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
            onPageChange={(page) => fetchProducts(page)}
            onEdit={(product) => {
              setEditingProduct(product);
              setIsFormOpen(true);
            }}
            onDelete={(id) => setDeletingId(id)}
          />
        </div>
      </main>

      {/* Modals */}
      {isFormOpen && (
        <ProductForm
          product={editingProduct}
          onSave={handleSaveProduct}
          onClose={() => setIsFormOpen(false)}
        />
      )}

      {deletingId && (
        <DeleteModal
          onConfirm={handleDeleteProduct}
          onCancel={() => setDeletingId(null)}
        />
      )}
    </div>
  );
};

export default App;
