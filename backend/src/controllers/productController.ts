import { Request, Response } from 'express';
import { query } from '../config/db';

export const getAllProducts = async (req: Request, res: Response): Promise<void> => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        const search = (req.query.search as string) || '';
        const sortBy = (req.query.sortBy as string) || 'created_at';
        const sortOrder = (req.query.sortOrder as string) || 'DESC';
        const offset = (page - 1) * limit;

        const searchQuery = `%${search}%`;

        // Validate sort columns to prevent SQL injection
        const validSortColumns = ['name', 'price', 'stock', 'created_at'];
        const sortColumn = validSortColumns.includes(sortBy) ? sortBy : 'created_at';
        const order = sortOrder.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

        const countResult = await query(
            'SELECT COUNT(*) FROM products WHERE name ILIKE $1',
            [searchQuery]
        );
        const totalItems = parseInt(countResult.rows[0].count);
        const totalPages = Math.ceil(totalItems / limit);

        const productsResult = await query(
            `SELECT * FROM products WHERE name ILIKE $1 ORDER BY ${sortColumn} ${order} LIMIT $2 OFFSET $3`,
            [searchQuery, limit, offset]
        );

        res.json({
            products: productsResult.rows,
            pagination: {
                totalItems,
                totalPages,
                currentPage: page,
                limit
            }
        });
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const createProduct = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, price, stock } = req.body;

        if (!name || price === undefined || stock === undefined) {
            res.status(400).json({ message: 'Name, price, and stock are required' });
            return;
        }

        const result = await query(
            'INSERT INTO products (name, price, stock) VALUES ($1, $2, $3) RETURNING *',
            [name, price, stock]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Error creating product:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const updateProduct = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { name, price, stock } = req.body;

        if (!name || price === undefined || stock === undefined) {
            res.status(400).json({ message: 'Name, price, and stock are required' });
            return;
        }

        const result = await query(
            'UPDATE products SET name = $1, price = $2, stock = $3 WHERE id = $4 RETURNING *',
            [name, price, stock, id]
        );

        if (result.rowCount === 0) {
            res.status(404).json({ message: 'Product not found' });
            return;
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        const result = await query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);

        if (result.rowCount === 0) {
            res.status(404).json({ message: 'Product not found' });
            return;
        }

        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
