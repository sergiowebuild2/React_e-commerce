import React from 'react';
import './ProductList.css';
import {useDispatch, useSelector} from 'react-redux';
import {addProductTocart} from './CartSlice' ; // Acción para agregar producto al carrito


const ProductList = () => {

  const dispatch = useDispatch();
  const cartProducts = useSelector(state => state.cart.cartProducts); // obtengo los articulos del carrito globalmente

  const products = [
    { id: 1, name: 'Product A', price: 60 },
    { id: 2, name: 'Product B', price: 75 },
    { id: 3, name: 'Product C', price: 30 },
    { id: 4, name: 'Product D', price: 45 },
    { id: 5, name: 'Product E', price: 55 },
    { id: 6, name: 'Product F', price: 15 },
    { id: 7, name: 'Product G', price: 25 }
  ];

  const handleAddTocart = (product) => {
    dispatch(addProductTocart(product)); // adiciono el producto al carrito
  }

  return (
    <>
      <div className="product-list">

        <h2 className="product-list-title">Productos</h2>

        <ul className="product-list-items">

        {products.map(product => (
          <li key={product.id} className="product-list-item">

          <span>
          <strong>{product.name} --- ${product.price}</strong>
          </span>

          <button 
          className={`add-to-cart-btn ${cartProducts.some(cartProduct => cartProduct.id === product.id) ? 'disabled' : ''}`} 
          onClick={() => handleAddTocart(product)}
          disabled={cartProducts.some(cartProduct => cartProduct.id === product.id)}>

          {cartProducts.some(cartProduct => cartProduct.id === product.id) ? 'Added' : 'Add to Cart'}

          </button>

          </li>
        ))}
     
        </ul>
      </div>
    </>
    
  );
};

export default ProductList;
