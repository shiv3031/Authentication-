import { createContext, useEffect, useState } from "react";
import { AppConstants } from "../util/constants.js";
import axios from "axios";
import { toast } from "react-toastify";

export const AppContext = createContext();

export const AppContextProvider = (props) => {

    const backendURL = AppConstants.BACEND_URL;

    axios.interceptors.request.use((config) => {
        const token = localStorage.getItem("authToken");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    });

    // =================== AUTH ===================
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userData, setUserData] = useState(null);

    const getUserData = async () => {
        try {
            const res = await axios.get(`${backendURL}/profile`);
            setUserData(res.data);
            setIsLoggedIn(true);
        } catch {
            setIsLoggedIn(false);
            setUserData(null);
        }
    };

    useEffect(() => {
        if (localStorage.getItem("authToken")) {
            getUserData();
        }
    }, []);



    // =================== CART SYSTEM ===================
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const savedCart = localStorage.getItem("cart");
        if (savedCart) setCart(JSON.parse(savedCart));
    }, []);

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product) => {
        const existing = cart.find(item => item.productId === product.productId);

        if (existing) {
            setCart(cart.map(item =>
                item.productId === product.productId
                    ? { ...item, qty: item.qty + 1 }
                    : item
            ));
        } else {
            setCart([...cart, { ...product, qty: 1 }]);
        }

        toast.success(`${product.name} added to cart`);
    };

    const removeFromCart = (productId) => {
        setCart(cart.filter(item => item.productId !== productId));
        toast.info("Item removed from cart");
    };

    const updateQuantity = (productId, qty) => {
        if (qty <= 0) return;
        setCart(cart.map(item =>
            item.productId === productId
                ? { ...item, qty: qty }
                : item
        ));
    };

    const clearCart = () => {
        setCart([]);
        localStorage.removeItem("cart");
    };


    // =================== LOGIN FUNCTION ===================
    const login = (token) => {
        localStorage.setItem("authToken", token);
        getUserData();
        setIsLoggedIn(true);
    };

    // =================== LOGOUT FUNCTION ===================
    const logout = () => {
        setIsLoggedIn(false);
        setUserData(null);
        localStorage.removeItem("authToken");
        localStorage.removeItem("cart");
    };


    // =================== CONTEXT VALUE ===================
    const contextValue = {
        backendURL,

        isLoggedIn, setIsLoggedIn,
        userData, setUserData,
        getUserData,
        login,
        logout,

        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
    };

    return (
        <AppContext.Provider value={contextValue}>
            {props.children}
        </AppContext.Provider>
    );
};
