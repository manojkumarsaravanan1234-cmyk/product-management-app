import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
});

export interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
    created_at: string;
}

export interface PaginationData {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    limit: number;
}

export interface GetProductsResponse {
    products: Product[];
    pagination: PaginationData;
}

export const productApi = {
    getAll: async (page = 1, limit = 10, search = '', sortBy = 'created_at', sortOrder = 'DESC'): Promise<GetProductsResponse> => {
        const response = await api.get<GetProductsResponse>(`/products`, {
            params: { page, limit, search, sortBy, sortOrder },
        });
        return response.data;
    },
    create: async (product: Omit<Product, 'id' | 'created_at'>): Promise<Product> => {
        const response = await api.post<Product>('/products', product);
        return response.data;
    },
    update: async (id: number, product: Omit<Product, 'id' | 'created_at'>): Promise<Product> => {
        const response = await api.put<Product>(`/products/${id}`, product);
        return response.data;
    },
    delete: async (id: number): Promise<void> => {
        await api.delete(`/products/${id}`);
    },
};

export default api;
