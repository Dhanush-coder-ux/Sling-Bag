import { LoginContext } from '../context/LoginContext';
import axios from 'axios';
import Cookies from 'js-cookie';
import { jwtDecode } from 'jwt-decode';
import { useContext } from 'react';

export const backend_url = import.meta.env.VITE_BACKEND_URL;

export const useNetWorkCalls = () => {
    const { logout } = useContext(LoginContext);
    
    const NetWorkCalls = async ({ method, path, data = null, ignoreCookie = false }) => {
        const urlToCall = `${backend_url}${path}`;
        method = method.toUpperCase();
        
        var accessToken = Cookies.get('access_token');
        const refreshToken = Cookies.get('refresh_token');

        let response;
        if ((accessToken !== undefined && refreshToken !== undefined) || ignoreCookie === true) {
            
            try {
                if (ignoreCookie === false && accessToken && refreshToken) {
                    try {
                        const decodedAccesToken = jwtDecode(accessToken, { verify: false });
                        const decodedRefreshToken = jwtDecode(refreshToken, { verify: false });
                        const currentTime = Math.floor(Date.now() / 1000);
                        
                        if (decodedAccesToken?.exp && decodedAccesToken.exp < currentTime) {
                            if (decodedRefreshToken?.exp && decodedRefreshToken.exp < currentTime) {
                                console.log('Refresh token expired, logging out');
                                await logout();
                                return null;
                            } else {
                                const newAccessToken = await axios.get(`${backend_url}/auth/token/access`, {
                                    headers: { Authorization: `Bearer ${refreshToken}` },
                                });

                                if (newAccessToken.status === 200) {
                                    Cookies.set('access_token', newAccessToken.data.access_token);
                                    accessToken = newAccessToken.data.access_token;
                                }
                            }
                        }
                    } catch (tokenErr) {
                        console.error("Token decoding error:", tokenErr);
                    }
                }
                
                const config = {
                    headers: {
                        ...(accessToken ? { "Authorization": `Bearer ${accessToken}` } : {}),
                        "Content-Type": "application/json",
                    }
                };
                
                if (method === "POST") {
                    response = await axios.post(urlToCall, data, config);
                } else if (method === "GET") {
                    response = await axios.get(urlToCall, config);
                } else if (method === "PUT") {
                    response = await axios.put(urlToCall, data, config);
                } else if (method === "DELETE") {
                    response = await axios.delete(urlToCall, config);
                } else {
                    throw new Error("Unsupported HTTP method");
                }
                
                if (response && response.status === 200) {
                    return response.data;
                }
                return null;

            } catch (error) {
                console.error("Network call error:", error);
                const res = error?.response;
                if (res && res.status === 401 && res.data?.detail && typeof res.data.detail === 'object' && res.data.detail.logout) {
                    await logout();
                }
                return null;
            }
        } else {
            console.log("No tokens present and ignoreCookie is false");
            return null;
        }
    };

    return { NetWorkCalls };
};
