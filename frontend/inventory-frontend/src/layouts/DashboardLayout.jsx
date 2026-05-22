import { Outlet, NavLink } from "react-router-dom";
import {
  FaBox,
  FaUsers,
  FaTruck,
  FaClipboardList,
  FaSignOutAlt,
  FaWarehouse,
} from "react-icons/fa";

function DashboardLayout() {
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  };

  const linkClass = ({ isActive }) =>
    isActive
      ? "flex items-center gap-3 bg-blue-600 text-white px-3 py-2 rounded"
      : "flex items-center gap-3 hover:text-blue-400 px-3 py-2";

  return (
    <div className="h-screen overflow-hidden bg-gray-100">
      {/* SIDEBAR */}
      <div className="fixed top-0 left-0 w-64 h-screen bg-gray-900 text-white p-5">
        <h1 className="text-2xl font-bold mb-8">Inventory System</h1>

        <ul className="space-y-2">
          {/* ADMIN */}
          {role === "ADMIN" && (
            <>
              <li>
                <NavLink to="/dashboard/products" className={linkClass}>
                  <FaBox />
                  Products
                </NavLink>
              </li>

              <li>
                <NavLink to="/dashboard/vendors" className={linkClass}>
                  <FaTruck />
                  Vendors
                </NavLink>
              </li>

              <li>
                <NavLink to="/dashboard/purchase-orders" className={linkClass}>
                  <FaClipboardList />
                  Purchase Orders
                </NavLink>
              </li>

              <li>
                <NavLink to="/dashboard/users" className={linkClass}>
                  <FaUsers />
                  Users
                </NavLink>
              </li>
            </>
          )}

          {/* PURCHASE MANAGER */}
          {role === "PURCHASE_MANAGER" && (
            <>
              <li>
                <NavLink to="/dashboard/products" className={linkClass}>
                  <FaBox />
                  Products
                </NavLink>
              </li>

              <li>
                <NavLink to="/dashboard/vendors" className={linkClass}>
                  <FaTruck />
                  Vendors
                </NavLink>
              </li>

              <li>
                <NavLink to="/dashboard/purchase-orders" className={linkClass}>
                  <FaClipboardList />
                  Purchase Orders
                </NavLink>
              </li>
            </>
          )}

          {/* WAREHOUSE STAFF */}
          {role === "WAREHOUSE_STAFF" && (
            <>
              <li>
                <NavLink to="/dashboard/products" className={linkClass}>
                  <FaBox />
                  Products
                </NavLink>
              </li>

              <li>
                <NavLink to="/dashboard/purchase-orders" className={linkClass}>
                  <FaWarehouse />
                  Receive Orders
                </NavLink>
              </li>
            </>
          )}
        </ul>

        <button
          onClick={logout}
          className="mt-10 flex items-center gap-2 bg-red-600 px-4 py-2 rounded w-full justify-center"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="ml-64 h-screen overflow-y-auto p-6">
        <div className="bg-white p-5 rounded shadow min-h-full">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;