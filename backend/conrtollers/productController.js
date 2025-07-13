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
        const newProduct = await pool.query(
           `INSERT INTO products (name, price, image)
            VALUES ($1, $2, $3)
            RETURNING *
            `,
             [name, price, image]
        );
        console.log('Product created successfully.')
        res.status(200).json({success: true, data: newProduct.rows[0]})
    }catch (error) {
        console.error('Error creating product.', error)
        res.status(500).json({success: false, message: error.message})
    }
}

export const getProduct = async(req, res) => {
    const {id} = req.params

    try{
        const result = await pool.query(
            `SELECT * FROM products WHERE id = $1`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        console.log('productById: ', result.rows[0])
        res.status(200).json({success: true, data: result.rows[0]})

    }catch (error) {
        console.error('Error creating product.', error)
        res.status(500).json({success: false, message: error.message})
    }
}

export const updateProduct = async(req, res) =>{
    const {id} = req.params
    const {name, price, image} = req.body;

    try{
        const updatedProduct = await pool.query(`
            UPDATE products
            SET name=$1, price=$2, image=$3
            WHERE id=$4
            RETURNING *
        `,
        [name, price, image,id]
    )

        if(updatedProduct.length === 0){
            return res.status(404).json({
                success: false,
                message: "product not found"
            })
        }

        console.log('product updated successfully')
        res.status(200).json({success: true, data: updatedProduct.rows[0]})
    }catch(error){
        console.error('Error updating product.', error)
        res.status(500).json({success: false, message: error.message})
    }
}



export const deleteProduct = async(req, res) => {
    const {id} = req.params
    try{
        const deletedProduct = await pool.query(`
            DELETE FROM products
            WHERE id=$1
            RETURNING * 
        `,
        [id])
        if(deletedProduct.length === 0){
            return res.status(404).json({
                success: false,
                message: "product not found"
            })
        }
        console.log('product deletd successfully')
        res.status(200).json({success: true, data: deletedProduct.rows[0]})

    }catch (error) {
        console.error('Error deleting product.', error)
        res.status(500).json({success: false, message: error.message})
    }
}