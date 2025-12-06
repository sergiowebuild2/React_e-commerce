import React from 'react';
import './ShoppingCart.css'; 
import {useDispatch, useSelector} from 'react-redux';
import {removeProductFromCart, clearCart, increaseProductQuantity, decreaseProductQuantity} from './CartSlice';

const ShoppingCart = () => {

  const dispatch = useDispatch();
  const cartProducts = useSelector(state => state.cart.cartProducts);
  const totalAmount = cartProducts.reduce((total, product) => total + product.price * product.quantity, 0);

  const handleRemoveProduct = productId => {
    dispatch(removeProductFromCart(productId));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const handleIncreaseQuantity = productId => {
    dispatch(increaseProductQuantity(productId));
  };

  const handleDecreaseQuantity = productId => {
    dispatch(decreaseProductQuantity(productId));
  };

  return (
    <>
      <div className="shopping-cart">

        <h2 className="shopping-cart-title">Shopping Cart</h2>

        <ul className="cart-items">

        {cartProducts.map(product => (
            <li key={product.id} className="cart-item">
              <span>{product.name} --- ${product.price}</span>

              <div className="quantity-controls">
                <button onClick={() => handleDecreaseQuantity(product.id)}>-</button>
                <span> {product.quantity}</span>
                <button onClick={() => handleIncreaseQuantity(product.id)}>+</button>
              </div>

              <button className="remove-item-btn" onClick={() => handleRemoveProduct(product.id)}>Remove</button>
            </li>
        ))}

        </ul>

        <button className="clear-cart-btn" onClick={() => handleClearCart()}>Clear Cart</button>

      </div>

      <div>{totalAmount ? <p>El monto total es: ${totalAmount}</p> : ''}</div>
    </>
  );
};

export default ShoppingCart;
