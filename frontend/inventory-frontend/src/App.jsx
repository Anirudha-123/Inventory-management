import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AuthProvider from "./context/AuthContext";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Vendors from "./pages/Vendors";
import PurchaseOrders from "./pages/PurchaseOrders";
import Unauthorized from "./pages/Unauthorized";

import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";

import DashboardLayout from "./layouts/DashboardLayout";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* PUBLIC ROUTES */}

          <Route path="/" element={<Navigate to="/login" />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />

          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* PROTECTED DASHBOARD LAYOUT */}

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            {/* DASHBOARD HOME */}

            <Route index element={<Dashboard />} />

            {/* PRODUCTS */}

            <Route
              path="products"
              element={
                <RoleRoute
                  allowedRoles={[
                    "ADMIN",
                    "WAREHOUSE_STAFF",
                    "PURCHASE_MANAGER",
                  ]}
                >
                  <Products />
                </RoleRoute>
              }
            />

            {/* VENDORS */}

            <Route
              path="vendors"
              element={
                <RoleRoute allowedRoles={["ADMIN", "PURCHASE_MANAGER"]}>
                  <Vendors />
                </RoleRoute>
              }
            />

            {/* PURCHASE ORDERS */}

            <Route
              path="purchase-orders"
              element={
                <RoleRoute
                  allowedRoles={[
                    "ADMIN",
                    "PURCHASE_MANAGER",
                    "WAREHOUSE_STAFF",
                  ]}
                >
                  <PurchaseOrders />
                </RoleRoute>
              }
            />
          </Route>

          {/* FALLBACK */}

          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
