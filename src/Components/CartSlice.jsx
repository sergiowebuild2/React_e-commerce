import {createSlice} from '@reduxjs/toolkit';

const initialState = {
    cartProducts: []
};

const CartSlice = createSlice ({
    // la función createSlice se compone de tres partes fundamentales la primera es el nombre
    name: 'cart',
    // la segunda es el estado inicial de esa funcion, en este caso como es un carrito de compra
    // su estado inicial es un array vacio
    initialState,
    // la tercera parte son los reductores que son la logica para hacer posible que el carrito funcione
    reducers: {

        addProductTocart(state, action) {
            // necesito que se adicione un item enviando esta accion, entonces primero creo una variable
            // que me compruebe que ya esta el item dentro del array
            const existingProduct = state.cartProducts.find(product => product.id === action.payload.id);
            // si el item ya esta dentro del array carItems sumele 1 a su cantidad
            if (existingProduct) {
                existingProduct.quantity +=1;
            // si no esta entonces adicionelo al array con cantidad de 1
            } else {
                state.cartProducts.push({...action.payload, quantity: 1});
            }
        },


        removeProductFromCart(state, action) {
            state.cartProducts = state.cartProducts.filter(product => product.id !== action.payload );
        },


        clearCart(state) {
            state.cartProducts = [];
        },


        increaseProductQuantity(state, action) {
            const productToIncrease = state.cartProducts.find(product => product.id === action.payload);
            if (productToIncrease) {
                productToIncrease.quantity += 1;
            }
        },


        decreaseProductQuantity(state, action) {
            // creo una variable donde encuentro ya el producto dentro del array
            const productToDecrease = state.cartProducts.find(product => product.id === action.payload);
            if (productToDecrease && productToDecrease.quantity > 1) {
                productToDecrease.quantity -= 1;
            }
        },

    }
 
});

// exporto los reductores
export const {
    addProductTocart,
    removeProductFromCart,
    clearCart,
    increaseProductQuantity,
    decreaseProductQuantity,
// que son las acciones del CartSlice
} = CartSlice.actions;

// y exporto por defecto el reducer que contiene los reuctores
export default CartSlice.reducer;






