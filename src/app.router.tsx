import { createBrowserRouter, Navigate } from "react-router";
import ShopLayouts from "./shop/layouts/ShopLayouts";
import ProductPage from "./shop/pages/product/ProductPage";
import GenderPages from "./shop/pages/gender/GenderPages";
import LoginPage from "./auth/pages/login/LoginPage";
import RegisterPage from "./auth/pages/register/RegisterPage";
import DashboardPage from "./admin/pages/DashboardPage";
import AdminProductsPage from "./admin/pages/products/AdminProductsPage";
import { lazy } from "react";
import HomePage from "./shop/pages/home/HomePage";
import { AdminProductPage } from "./admin/pages/product/AdminProductPage";
import {
  AdminRoute,
  NotAhtenticatedRoute,
} from "./components/routes/ProtectedRoutes";

const AuthLayout = lazy(() => import("./auth/layouts/AuthLayout"));
const AdminLayout = lazy(() => import("./admin/layouts/AdminLayout"));

export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <ShopLayouts />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "product/:idSlug",
        element: <ProductPage />,
      },
      {
        path: "gender/:gender",
        element: <GenderPages />,
      },
    ],
  },
  {
    path: "/auth",
    element: (
      <NotAhtenticatedRoute>
        <AuthLayout />
      </NotAhtenticatedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="auth/login" />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
    ],
  },
  {
    path: "/admin",
    element: (
      <AdminRoute>
        <AdminLayout />,
      </AdminRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "products",
        element: <AdminProductsPage />,
      },
      {
        path: "products/:id",
        element: <AdminProductPage />,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" />,
  },
]);
