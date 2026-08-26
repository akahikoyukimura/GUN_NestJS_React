import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Home from "../pages/Home";
import Products from "../pages/Products";
import { Product } from "../components";
import {
  AboutPage,
  Cart,
  Checkout,
  ContactPage,
  PageNotFound,
  Register,
} from "../pages";
import PublicRoute from "./Auth/PublicRoute";
import ProtectedRoute from "./Auth/ProtectedRoute";
import AppLayout from "./AppLayout";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        /> */}
      </Route>

      {/* Protected routes */}

      <Route element={<AppLayout />}>
        <Route element={<ProtectedRoute />}>
          <Route path="/product" element={<Products />} />
          <Route path="/product/:category" element={<Products />} />
          <Route
            path="/product/:category/:subCategory1"
            element={<Products />}
          />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/home" element={<Home />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Route>

        {/* Unknown route */}
        <Route path="/product/*" element={<PageNotFound />} />
        <Route path="*" element={<PageNotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
