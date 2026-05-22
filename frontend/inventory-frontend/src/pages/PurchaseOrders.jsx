import { useEffect, useState } from "react";

import PurchaseOrderForm from "../components/PurchaseOrderForm";

import {
  getPurchaseOrders,
  sendPurchaseOrder,
  acceptPurchaseOrder,
  rejectPurchaseOrder,
  receivePurchaseOrder,
} from "../services/purchaseOrderService";

function PurchaseOrders() {
  const [orders, setOrders] = useState([]);

  const [editingOrder, setEditingOrder] = useState(null);

  // CURRENT USER ROLE

  const role = localStorage.getItem("role");

  useEffect(() => {
    loadPurchaseOrders();
  }, []);

  const loadPurchaseOrders = async () => {
    try {
      const response = await getPurchaseOrders();

      setOrders(response.data);

      console.log(response.data);
    } catch (error) {
      console.log(error);

      alert("Failed to load purchase orders");
    }
  };

  const handleSend = async (id) => {
    try {
      await sendPurchaseOrder(id);

      loadPurchaseOrders();
    } catch (error) {
      alert("You are not authorized");
    }
  };

  const handleAccept = async (id) => {
    try {
      await acceptPurchaseOrder(id);

      loadPurchaseOrders();
    } catch (error) {
      alert("You are not authorized");
    }
  };

  const handleReject = async (id) => {
    try {
      await rejectPurchaseOrder(id);

      loadPurchaseOrders();
    } catch (error) {
      alert("You are not authorized");
    }
  };

  const handleReceive = async (id) => {
    try {
      await receivePurchaseOrder(id);

      loadPurchaseOrders();
    } catch (error) {
      alert("Only warehouse staff can receive orders");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "CREATED":
        return "bg-gray-500";

      case "SENT":
        return "bg-blue-500";

      case "ACCEPTED":
        return "bg-green-600";

      case "REJECTED":
        return "bg-red-600";

      case "RECEIVED":
        return "bg-purple-600";

      default:
        return "bg-gray-400";
    }
  };

  return (
    <div>
      {/* TITLE */}

      <div className="flex justify-between items-center mb-5">
        <h1 className="text-3xl font-bold">Purchase Orders</h1>

        <div className="bg-blue-600 text-white px-4 py-2 rounded">
          Role: {role}
        </div>
      </div>

      {/* FORM */}

      {(role === "ADMIN" || role === "PURCHASE_MANAGER") && (
        <PurchaseOrderForm
          reloadPurchaseOrders={loadPurchaseOrders}
          editingOrder={editingOrder}
          setEditingOrder={setEditingOrder}
        />
      )}

      {/* EMPTY */}

      {orders.length === 0 && (
        <div className="bg-white p-10 rounded shadow text-center text-gray-500">
          No Purchase Orders Found
        </div>
      )}

      {/* LIST */}

      <div className="space-y-5">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded shadow p-5">
            {/* HEADER */}

            <div className="flex justify-between mb-5">
              <div>
                <h2 className="text-2xl font-bold">PO #{order.id}</h2>

                <p className="mt-1">
                  Vendor:
                  <span className="font-semibold ml-2">
                    {order.vendor?.vendorName}
                  </span>
                </p>

                <p className="mt-1">
                  Total:
                  <span className="font-semibold ml-2">
                    ₹{order.totalAmount}
                  </span>
                </p>
              </div>

              <span
                className={`${getStatusColor(order.status)} text-white px-4 py-2 rounded h-fit`}
              >
                {order.status}
              </span>
            </div>

            {/* TABLE */}

            <table className="w-full mb-5 border">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-3 border">Product</th>

                  <th className="p-3 border">Quantity</th>

                  <th className="p-3 border">Price</th>
                </tr>
              </thead>

              <tbody>
                {order.items?.map((item) => (
                  <tr key={item.id}>
                    <td className="p-3 border">{item.product?.productName}</td>

                    <td className="p-3 border">{item.quantity}</td>

                    <td className="p-3 border">₹{item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* ACTIONS */}

            <div className="flex gap-3 flex-wrap">
              {/* CREATED */}

              {order.status === "CREATED" &&
                (role === "ADMIN" || role === "PURCHASE_MANAGER") && (
                  <>
                    <button
                      onClick={() => setEditingOrder(order)}
                      className="bg-yellow-500 text-white px-4 py-2 rounded"
                    >
                      Update
                    </button>

                    <button
                      onClick={() => handleSend(order.id)}
                      className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                      Send
                    </button>
                  </>
                )}

              {/* SENT */}

              {order.status === "SENT" &&
                (role === "ADMIN" || role === "PURCHASE_MANAGER") && (
                  <>
                    <button
                      onClick={() => handleAccept(order.id)}
                      className="bg-green-600 text-white px-4 py-2 rounded"
                    >
                      Accept
                    </button>

                    <button
                      onClick={() => handleReject(order.id)}
                      className="bg-red-600 text-white px-4 py-2 rounded"
                    >
                      Reject
                    </button>
                  </>
                )}

              {/* ACCEPTED */}

              {order.status === "ACCEPTED" && role === "WAREHOUSE_STAFF" && (
                <button
                  onClick={() => handleReceive(order.id)}
                  className="bg-purple-600 text-white px-4 py-2 rounded"
                >
                  Receive
                </button>
              )}

              {/* RECEIVED */}

              {order.status === "RECEIVED" && (
                <div className="bg-green-100 text-green-700 px-4 py-2 rounded font-semibold">
                  Order Received Successfully
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PurchaseOrders;
