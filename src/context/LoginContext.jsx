import React, { createContext, useContext, useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { backend_url } from '../components/Network';
import { jwtDecode } from 'jwt-decode';

export const LoginContext = createContext();

export const LoginContextProvider = (props) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loginLoading, setLoginLoading] = useState(false);
    const [user, setUser] = useState(null);
    const navigateTo = useNavigate();

    // DAuth Login redirect
    const login = async () => {
        try {
            setLoginLoading(true);
            console.log("Initiating DAuth Login via:", `${backend_url}/auth/user`);
            const res = await axios.get(`${backend_url}/auth/user?redirect_for=user`);
            if (res && res.data && res.data.login_url) {
                window.location.href = res.data.login_url;
                return true;
            }
            setLoginLoading(false);
            return false;
        } catch (e) {
            console.error("Error initiating DAuth Login:", e);
            setLoginLoading(false);
            return false;
        }
    };

    const logout = async () => {
        console.log("Logging out user...");
        Cookies.remove('access_token');
        Cookies.remove('refresh_token');
        Cookies.remove('user_name');
        Cookies.remove('user_profile');
        Cookies.remove('role');
        Cookies.remove('email');
        setUser(null);
        setIsLoggedIn(false);
    };

    // Callback token exchange receiver
    const getLoginCredentials = async ({ user_token, user_name, user_profile, user_email }) => {
        try {
            const res = await axios.get(`${backend_url}/auth/token/both?token=${user_token}`);
            console.log("DAuth Credentials Received:", res);
            if (res.status === 200) {
                const data = res.data;
                const email = data.email || user_email || "";
                
                Cookies.set("access_token", data.access_token);
                Cookies.set('refresh_token', data.refresh_token);
                Cookies.set('user_name', data.user_name || user_name);
                Cookies.set('user_profile', data.profile_picture || user_profile);
                Cookies.set('role', data.role || 'user');
                if (email) Cookies.set('email', email);

                setUser({
                    name: data.user_name || user_name,
                    email: email,
                    profile: data.profile_picture || user_profile,
                    role: data.role || 'user'
                });
                setIsLoggedIn(true);
            }
        } catch (e) {
            console.error("Something went wrong during DAuth callback exchange:", e);
        } finally {
            navigateTo('/', { replace: true });
        }
    };

    const checkIsUserLoggedIn = async () => {
        const token = Cookies.get("access_token");
        const name = Cookies.get("user_name");
        let email = Cookies.get("email");

        if (token && !email) {
            try {
                const decoded = jwtDecode(token);
                if (decoded?.email) {
                    email = decoded.email;
                    Cookies.set("email", email);
                }
            } catch (e) {}
        }

        if (token && name) {
            setIsLoggedIn(true);
            setUser({
                name,
                email: email || "",
                profile: Cookies.get("user_profile"),
                role: Cookies.get("role") || 'user'
            });
        } else {
            setIsLoggedIn(false);
            setUser(null);
        }
    };

    useEffect(() => {
        checkIsUserLoggedIn();
    }, []);

    const values = {
        login,
        logout,
        getLoginCredentials,
        checkIsUserLoggedIn,
        isLoggedIn,
        setIsLoggedIn,
        loginLoading,
        user
    };

    return (
        <LoginContext.Provider value={values}>
            {props.children}
        </LoginContext.Provider>
    );
};
