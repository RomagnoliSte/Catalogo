import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../contexts/AuthContext";
import { LoginPage } from "../pages/LoginPage/LoginPage";
import { CatalogPage } from "../pages/CatalogPage/CatalogPage";
import { ProductDetailPage } from "../pages/ProductDetailPage/ProductDetailPage";
import { ExibicaoPage } from "../pages/ExibicaoPage/ExibicaoPage";
import { Spinner } from "../components/common/Spinner/Spinner";

const ProtectedLayout = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
        }}
      >
        <Spinner size="lg" text="Carregando sessão..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    element: <ProtectedLayout />,
    children: [
      {
        path: "/",
        element: <CatalogPage />,
      },
      {
        path: "/produto/:id",
        element: <ProductDetailPage />,
      },
      {
        path: "/exibicao",
        element: <ExibicaoPage />,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);
