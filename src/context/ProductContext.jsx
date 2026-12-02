import Cookies from 'js-cookie';
import { useNetWorkCalls } from '../components/Network';
import React, { createContext, useContext, useState, useEffect } from 'react';

export const ProductContext = createContext();

export const ProductContextProvider = (props) => {
    const [products, setProducts] = useState({ allProducts: [], filteredProducts: [] });
    const [productInfo, setProductInfo] = useState({});
    const { NetWorkCalls } = useNetWorkCalls();

    const getProducts = async ({ setLoading, force = false } = {}) => {
        // If products are already in memory and force is false, refresh in background without flicker
        if (products.allProducts && products.allProducts.length > 0 && !force) {
            if (setLoading) setLoading(false);
            NetWorkCalls({ method: 'GET', path: '/products', ignoreCookie: true }).then((res) => {
                if (res && res.products) {
                    setProducts({
                        allProducts: res.products,
                        filteredProducts: res.products
                    });
                }
            }).catch(() => {});
            return true;
        }

        try {
            if (setLoading) setLoading(true);
            const res = await NetWorkCalls({ method: 'GET', path: '/products', ignoreCookie: true });
            if (res && res.products) {
                setProducts({
                    allProducts: res.products,
                    filteredProducts: res.products
                });
                return true;
            }
            return false;
        } catch (e) {
            console.error("Error fetching products:", e);
            return false;
        } finally {
            if (setLoading) setLoading(false);
        }
    };

    const getProductInfo = async ({ productId, setLoading } = {}) => {
        try {
            if (setLoading) setLoading(true);
            let path = `/products/${productId}`;
            let ignoreCookie = true;
            if (Cookies.get('access_token') && Cookies.get('refresh_token')) {
                path = `/products/${productId}?cart_info=true`;
                ignoreCookie = false;
            }
            const res = await NetWorkCalls({ method: 'GET', path: path, ignoreCookie: ignoreCookie });
            if (res && res.product) {
                setProductInfo(res.product);
                return true;
            }
            return false;
        } catch (e) {
            console.error("Error fetching product info:", e);
            return false;
        } finally {
            if (setLoading) setLoading(false);
        }
    };

    // Pre-fetch products on app start
    useEffect(() => {
        getProducts();
    }, []);

    const values = { getProducts, getProductInfo, setProducts, products, setProductInfo, productInfo };

    return (
        <ProductContext.Provider value={values}>
            {props.children}
        </ProductContext.Provider>
    );
};
