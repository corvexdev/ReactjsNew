import React from 'react'
import { Link } from 'react-router-dom';

function Products() {
    const products = [
        {
            id: 1,
            name: "Product 1",
            price: 10.99
        },
        {
            id: 2,
            name: "Product 2",
            price: 19.99
        }
    ];

    return (
        <div>
                {products.map(product => (
                   <Link to={`/products/${product.id}`}>{product.name}</Link>
                ))}
        </div>
    )
}

export default Products