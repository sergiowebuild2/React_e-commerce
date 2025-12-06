import React from 'react';
import {useState, useEffect} from 'react';
import {useSelector} from 'react-redux';
import './SuperCoin.css';

function SuperCoin(){

    const [superCoins, setSuperCoins] = useState(0);

    const cartProducts = useSelector(state => state.cart.cartProducts);

    const Total = cartProducts.reduce((total, product) => total + product.price * product.quantity, 0);

    // uso useEffect para crear un efecto de estado derivado: actualizar superCoins a partir de los cambios en Total
    useEffect(() => {
        if(Total >=100 && Total <200) {
            setSuperCoins(10);
        } else if (Total >=200 && Total <300) {
            setSuperCoins(20);
        } else if (Total >=300) {
            setSuperCoins(30);
        } else {
            setSuperCoins(0);
        }
    }, [Total]);

    return(
        <>
            <div className="super-coins">
                <h2 className="super-coins-title">Super Coins</h2>
                <p className="super-coins-info">You will earn {superCoins} super coins with this purchase.</p>
            </div>
        </>
    );

    };

    export default SuperCoin;



