import React, { createContext, useContext, useEffect, useState } from "react";

import {
  getToken,
  saveRefreshedToken,
  clearToken,
  saveToken,
} from "../utils/authStorage";

import { refreshRequest, refreshToken, logoutRequest } from "../api/authApi";
import { useLoading } from "./LoadingContext";
import { useNavigate } from "react-router-dom";

// create context that we gonna use to provide values (like an empty box)
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // add logic to set the values and functions that we gonna provide
  const [token, setToken] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const navigate = useNavigate();
  // const { setLoading } = useLoading();

  useEffect(() => {
    const initializeAuth = async () => {
      const existingToken = getToken();
      console.log("existtole", existingToken);

      if (existingToken) {
        setToken(existingToken);
        setIsInitializing(false);
        return;
      }

      //logout();
      navigate("/login");
      setIsInitializing(false);

      //   try {
      //     //setLoading(true);
      //     const data = await refreshToken();

      //     //saveRefreshedToken(data.access_token);
      //     saveToken(data.access_token,"false",data.user);
      //     setToken(data.access_token);
      //   } catch {
      //     clearToken();
      //     setToken(null);
      //   } finally {
      //     setIsInitializing(false);
      //     //setLoading(false);
      //   }
    };

    initializeAuth();
  }, []);

  const login = (accessToken, rememberMe, user) => {
    saveToken(accessToken, rememberMe, user);
    setToken(accessToken);
  };

  const logout = async () => {
    try {
      await logoutRequest();
    } finally {
      clearToken();
      setToken(null);
    }
  };

  return (
    // what to provide to context that we initialized above
    <AuthContext.Provider
      value={{
        token,
        isAuthenticated: !!token,
        isInitializing,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// export the useAuth that gonna let other component to access the AuthContext
export const useAuth = () => {
  return useContext(AuthContext);
};
