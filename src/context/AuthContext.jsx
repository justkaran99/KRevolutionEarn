import React, { createContext, useState, useContext, useEffect } from 'react';
import { toast } from 'react-toastify';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const token = localStorage.getItem('token');
  const TMDID = localStorage.getItem('TMDID');

  if (token) {
    setCurrentUser({
      TMDID,
      token
    });
  }
  setLoading(false);
}, []);

  const login = async (loginData) => {
    try {
      const loginResult = await authService.login(loginData.email, loginData.password);
      if (loginResult.status === true) {
        const loginParts = loginResult.data.split("^");
        const TMDID = loginParts[1];
        const tokenResult = await authService.getToken(loginData.email, loginData.password, 1);

        if (tokenResult.status === true && tokenResult.data) {
          const userData = {
            TMDID: TMDID,
            token: tokenResult.data
          };
          localStorage.setItem('token', tokenResult.data);
          localStorage.setItem('TMDID', TMDID);
          setCurrentUser(userData);
          toast.success('Login successful');
          return { success: true, message: 'Login successful' };
        } else {
          toast.error(loginResult.data);
        }
      } else {
        throw new Error(loginResult.data || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const result = await authService.register(userData);
      if(result.data?.includes('success')){
        toast.success('Otp Sent Successfully!');
      }
      else{
        toast.error(result.data);
      }
      return result;
    } catch (error) {
      throw error;
    }
  };
  
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('TMDID');
    setCurrentUser(null);
  };

  const country = async () => {
    try {
      const result = await authService.getCountry();

      if (result.status === true && result.DataList) {
        return result.DataList; 
      } else {
        throw new Error("Failed to load countries");
      }
    } catch (error) {
      console.error("Country error:", error);
      throw error;
    }
  };
  
const verifyOtp = async (otpData) => {
  try {
    const result = await authService.verifyOtp(otpData);
    console.log('Auth Context' + result.data);
    if(result.data?.includes('success')){
      toast.success('OTP verified successfully!');
    } else {
      toast.error(result.data || 'OTP verification failed');
    }
    return result;
  } catch (error) {
    console.error('OTP verification error:', error);
    const errorMessage = error.response?.data?.data || error.message || 'OTP verification failed';
    toast.error(errorMessage);
    throw error;
  }
};

  const value = {
    currentUser,
    login,
    register,
    logout,
    country,
    verifyOtp,
    isAuthenticated: !!currentUser?.token
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};