import { pool } from '../config/db.js';

export const getProducts = async (req, res) => {
    try {
        const products = await pool.query(`
            SELECT * FROM products
            ORDER BY created_at DESC`
        )
        console.log('Products fetched successfully.', products)
        res.status(200).json({success: true, data: products.rows})
    } catch (error) {
        console.error('Error getting products.', error)
        res.status(500).json({success: false, message: error.message})
    }
}

export const createProduct = async (req, res) => {
    const {name, price, image} = req.body
    if (!name ||!price ||!image) {
        return res.status(400).json({success: false, message: 'Missing required fields'})
    }
    try{
        const newProduct = await pool.query(`
            INSERT INTO products (name, price, image) 
            VALUES (${name}, ${price}, ${image})
            RETURNING *
            `
        )
        console.log('Product created successfully.')
        res.status(200).json({success: true, data: newProduct.rows[0]})
    }catch (error) {
        console.error('Error creating product.', error)
        res.status(500).json({success: false, message: error.message})
    }
}

export const deleteProduct = (req, res) => {res.send('delete product')}

export const updateProduct = (req, res) => {res.send('update product')}

export const getProduct = (req, res) => {res.send('get product by id')}