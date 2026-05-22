import { Link } from "react-router-dom";

function Navbar() {
  const role = localStorage.getItem("role");

  return (
    <div className="bg-gray-900 text-white p-4 flex gap-5">
      <Link to="/dashboard">Dashboard</Link>

      {role === "ADMIN" && (
        <>
          <Link to="/products">Products</Link>
          <Link to="/vendors">Vendors</Link>
        </>
      )}

      {(role === "ADMIN" || role === "PURCHASE_MANAGER") && (
        <Link to="/purchase-orders">Purchase Orders</Link>
      )}
    </div>
  );
}

export default Navbar;
