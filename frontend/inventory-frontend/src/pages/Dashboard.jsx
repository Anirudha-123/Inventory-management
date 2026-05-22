import { useContext, useEffect, useState } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import { AuthContext } from "../context/AuthContext";

import { getProducts } from "../services/productService";

import { getVendors } from "../services/vendorService";

import { getPurchaseOrders } from "../services/purchaseOrderService";

function Dashboard() {
  const { user } = useContext(AuthContext);

  const [products, setProducts] = useState([]);

  const [vendors, setVendors] = useState([]);

  const [orders, setOrders] = useState([]);

  const [lowStock, setLowStock] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const productResponse =
        await getProducts();

      setProducts(productResponse.data);

      const lowProducts =
        productResponse.data.filter(
          (p) =>
            p.quantity <
            p.minimumStock,
        );

      setLowStock(lowProducts);

      // LOAD VENDORS

      try {
        const vendorResponse =
          await getVendors();

        setVendors(vendorResponse.data);
      } catch (error) {
        console.log(
          "Vendor access denied",
        );
      }

      // LOAD PURCHASE ORDERS

      try {
        const orderResponse =
          await getPurchaseOrders();

        setOrders(orderResponse.data);
      } catch (error) {
        console.log(
          "PO access denied",
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  // CATEGORY CHART

  const categoryMap = {};

  products.forEach((p) => {
    categoryMap[p.category] =
      (categoryMap[p.category] || 0) + 1;
  });

  const categoryData =
    Object.keys(categoryMap).map(
      (key) => ({
        name: key,
        value: categoryMap[key],
      }),
    );

  // ORDER STATUS CHART

  const statusMap = {};

  orders.forEach((o) => {
    statusMap[o.status] =
      (statusMap[o.status] || 0) + 1;
  });

  const statusData =
    Object.keys(statusMap).map(
      (key) => ({
        name: key,
        value: statusMap[key],
      }),
    );

  const COLORS = [
    "#2563eb",
    "#16a34a",
    "#dc2626",
    "#9333ea",
    "#f59e0b",
  ];

  return (
    <div>
      {/* HEADER */}

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">
          Inventory Dashboard
        </h1>

        <p className="text-gray-500 mt-2 text-lg">
          Welcome back,
          <span className="font-semibold ml-2 text-black">
            {user?.role}
          </span>
        </p>
      </div>

      {/* TOP CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-6 shadow-lg">
          <h2 className="text-lg">
            Total Products
          </h2>

          <p className="text-4xl font-bold mt-4">
            {products.length}
          </p>
        </div>

        <div className="bg-gradient-to-r from-red-500 to-red-700 text-white rounded-xl p-6 shadow-lg">
          <h2 className="text-lg">
            Low Stock
          </h2>

          <p className="text-4xl font-bold mt-4">
            {lowStock.length}
          </p>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-700 text-white rounded-xl p-6 shadow-lg">
          <h2 className="text-lg">
            Vendors
          </h2>

          <p className="text-4xl font-bold mt-4">
            {vendors.length}
          </p>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-700 text-white rounded-xl p-6 shadow-lg">
          <h2 className="text-lg">
            Purchase Orders
          </h2>

          <p className="text-4xl font-bold mt-4">
            {orders.length}
          </p>
        </div>
      </div>

      {/* CHARTS */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {/* CATEGORY BAR CHART */}

        <div className="bg-white rounded-xl shadow p-5">
          <h2 className="text-2xl font-bold mb-5">
            Products By Category
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <BarChart data={categoryData}>
              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="value"
                fill="#2563eb"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* STATUS PIE CHART */}

        <div className="bg-white rounded-xl shadow p-5">
          <h2 className="text-2xl font-bold mb-5">
            Purchase Order Status
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label
              >
                {statusData.map(
                  (entry, index) => (
                    <Cell
                      key={index}
                      fill={
                        COLORS[
                          index %
                            COLORS.length
                        ]
                      }
                    />
                  ),
                )}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* LOW STOCK TABLE */}

      <div className="bg-white rounded-xl shadow p-6 mt-8">
        <h2 className="text-2xl font-bold mb-5 text-red-600">
          Low Stock Alerts
        </h2>

        {lowStock.length === 0 ? (
          <p className="text-green-600 font-semibold">
            All products are sufficiently stocked
          </p>
        ) : (
          <table className="w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 border">
                  Product
                </th>

                <th className="p-3 border">
                  Current Stock
                </th>

                <th className="p-3 border">
                  Minimum Stock
                </th>
              </tr>
            </thead>

            <tbody>
              {lowStock.map((p) => (
                <tr key={p.id}>
                  <td className="p-3 border">
                    {p.productName}
                  </td>

                  <td className="p-3 border text-red-600 font-bold">
                    {p.quantity}
                  </td>

                  <td className="p-3 border">
                    {p.minimumStock}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* RECENT PURCHASE ORDERS */}

      <div className="bg-white rounded-xl shadow p-6 mt-8">
        <h2 className="text-2xl font-bold mb-5">
          Recent Purchase Orders
        </h2>

        <div className="space-y-4">
          {orders
            .slice(-5)
            .reverse()
            .map((order) => (
              <div
                key={order.id}
                className="border rounded-lg p-4 flex justify-between items-center"
              >
                <div>
                  <h3 className="font-bold text-lg">
                    PO #{order.id}
                  </h3>

                  <p className="text-gray-500">
                    Vendor:
                    {" "}
                    {
                      order.vendor
                        ?.vendorName
                    }
                  </p>
                </div>

                <div>
                  <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;