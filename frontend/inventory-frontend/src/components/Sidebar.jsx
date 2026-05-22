import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="fixed top-0 left-0 w-64 h-screen bg-gray-900 text-white p-5">
      <h1 className="text-2xl font-bold mb-10">Inventory</h1>

      <ul className="space-y-4">
        <li>
          <Link to="/" className="block hover:text-blue-400">
            Dashboard
          </Link>
        </li>

        <li>
          <Link to="/products" className="block hover:text-blue-400">
            Products
          </Link>
        </li>

        <li>
          <Link to="/vendors" className="block hover:text-blue-400">
            Vendors
          </Link>
        </li>

        <li>
          <Link to="/purchase-orders" className="block hover:text-blue-400">
            Purchase Orders
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
