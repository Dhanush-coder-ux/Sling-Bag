import React, { createContext, useContext, useEffect, useState } from 'react'
import Cookies from 'js-cookie'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { CartContext } from './CartContext'
import { backend_url } from '../components/Network'


export const LoginContext=createContext()

export const LoginContextProvider = (props) => {
    const [isLoggedIn,setIsLoggedIn]=useState(false)
    // const  { setCartCount } = useContext(CartContext)
    const navigateTo=useNavigate()

    const sendOtp = async (email) => {
        try {
            const res = await axios.post(`${backend_url}/auth/otp/send`, { email });
            return res.status === 200;
        } catch (e) {
            console.error("Error sending OTP: ", e);
            return false;
        }
    }

    const verifyOtp = async (email, otp) => {
        try {
            const res = await axios.post(`${backend_url}/auth/otp/verify`, { email, otp });
            if (res.status === 200) {
                const data = res.data;
                Cookies.set("access_token", data.access_token);
                Cookies.set('refresh_token', data.refresh_token);
                Cookies.set('user_name', data.user_name);
                Cookies.set('user_profile', data.profile_picture);
                Cookies.set('role', data.role);
                setIsLoggedIn(true);
                return true;
            }
            return false;
        } catch (e) {
            console.error("Error verifying OTP: ", e);
            return false;
        }
    }

    const logout=async()=>{
        console.log("on logout");
        
        Cookies.remove('access_token');
        Cookies.remove('refresh_token');
        Cookies.remove('user_name');
        Cookies.remove('user_profile');
        Cookies.remove('role')

        // setCartCount(0)

        setIsLoggedIn(false)
    }

    // Keeping old logic temporarily just in case
    const login=async()=>{
        console.log("on login",backend_url);
        
        try{
            const res=await axios.get(`${backend_url}/auth/user`)
            if (res){
                window.location.href=res.data.login_url
            }
            else return false
        }
        catch (e){
            console.error("Error Login : ",e);
            return false
        }
    }

    const getLoginCredentials=async({user_token,user_name,user_profile})=>{
        try{
            const res=await axios.get(`${backend_url}/auth/token/both?token=${user_token}`);
            console.log("Credentials : ",res)
            if (res.status==200){
                Cookies.set("access_token",res.data.access_token);
                Cookies.set('refresh_token',res.data.refresh_token);
                Cookies.set('user_name',user_name)
                Cookies.set('user_profile',user_profile)
                Cookies.set('role',res.data.role)
                setIsLoggedIn(true)
                
            }
            else{
                console.warn("Something went wrong please sigin in again ! ");
            }

        }
        catch (e){
            console.error("Something went wrong please sigin in again ! ",e);
        }finally{
            navigateTo('/',{'replace':true})
            console.log("finally block");
            
        }
    }

    const checkIsUserLoggedIn=async()=>{
            if (
                Cookies.get("access_token") &&
                Cookies.get('refresh_token') &&
                Cookies.get('user_name')
            ){

                setIsLoggedIn(true)
            }
            else{
                await logout()
            }
    }

    useEffect(()=>{
        checkIsUserLoggedIn()
    })

    const values={login,logout,getLoginCredentials,checkIsUserLoggedIn,isLoggedIn,setIsLoggedIn, sendOtp, verifyOtp}

    return (
        <LoginContext.Provider value={values}>
            {props.children}
        </LoginContext.Provider>
    )
}
