import Cookies from 'js-cookie';
import { useNetWorkCalls } from '../components/Network';
import React, { createContext, useContext, useEffect, useState } from 'react';

export const CartContext = createContext();

export const CartContextProvider = (props) => {
    const [cartCount, setCartCount] = useState(0);
    const [userCart, setUserCart] = useState([]);
    const { NetWorkCalls } = useNetWorkCalls();

    const addToCart = async ({ productId, ProductCurCartCount, customInstruction }) => {
        try {
            // Optimistic update
            setUserCart((prev) =>
                prev.map((item) =>
                    item.product_id === productId
                        ? { 
                            ...item, 
                            quantity: item.quantity + 1, 
                            total_price: (item.quantity + 1) * (item.offer_price || item.price),
                            ...(customInstruction ? { custom_instruction: customInstruction } : {})
                          }
                        : item
                )
            );
            setCartCount((prev) => prev + 1);

            const payload = { product_id: productId, quantity: ProductCurCartCount + 1 };
            if (customInstruction) {
                payload.custom_instruction = customInstruction;
            }

            const res = await NetWorkCalls({
                method: 'post',
                path: '/user/cart',
                data: payload
            });
            if (res) {
                await getUserCart();
                return true;
            } else {
                await getUserCart();
                return false;
            }
        } catch (e) {
            console.error("Error adding cart : ", e);
            await getUserCart();
            return false;
        }
    };

    const removeToCart = async ({ productId, ProductCurCartCount }) => {
        if (ProductCurCartCount <= 1) {
            return await deleteCartProduct({ productId });
        }

        try {
            // Optimistic update
            setUserCart((prev) =>
                prev.map((item) =>
                    item.product_id === productId
                        ? { ...item, quantity: item.quantity - 1, total_price: (item.quantity - 1) * item.price }
                        : item
                )
            );
            setCartCount((prev) => Math.max(0, prev - 1));

            const res = await NetWorkCalls({
                method: 'post',
                path: '/user/cart',
                data: { product_id: productId, quantity: ProductCurCartCount - 1 }
            });
            if (res) {
                await getUserCart();
                return true;
            } else {
                await getUserCart();
                return false;
            }
        } catch (e) {
            console.error("Error removing cart : ", e);
            await getUserCart();
            return false;
        }
    };

    const deleteCartProduct = async ({ productId }) => {
        try {
            setUserCart((prev) => prev.filter((item) => item.product_id !== productId));
            const res = await NetWorkCalls({ method: 'delete', path: `/user/cart?product_id=${productId}` });
            if (res) {
                await getUserCart();
                await getUserCartCount();
                return true;
            }
            return false;
        } catch (e) {
            console.error("Error removing cart : ", e);
            await getUserCart();
            return false;
        }
    };

    const getUserCart = async () => {
        try {
            const res = await NetWorkCalls({ method: 'get', path: '/user/cart' });
            if (res && res.user_carts) {
                setUserCart(res.user_carts);
                sessionStorage.setItem('userCart', JSON.stringify(res.user_carts));
            }
        } catch (e) {
            console.error("Error getting user cart : ", e);
            return false;
        }
    };

    const getUserCartCount = async () => {
        try {
            if (!Cookies.get('access_token') || !Cookies.get('refresh_token')) {
                setCartCount(0);
                return;
            }
            const res = await NetWorkCalls({ method: 'get', path: '/user/cart/count' });
            if (res && res.cart_count !== undefined) {
                setCartCount(res.cart_count);
            }
        } catch (e) {
            console.error("Error getting user cart count : ", e);
            return false;
        }
    };

    useEffect(() => {
        getUserCartCount();
    }, []);

    const values = {
        addToCart,
        removeToCart,
        getUserCartCount,
        getUserCart,
        deleteCartProduct,
        userCart,
        setUserCart,
        cartCount,
        setCartCount
    };

    return (
        <CartContext.Provider value={values}>
            {props.children}
        </CartContext.Provider>
    );
};
