import { useEffect, useState } from "react";

import { getProducts } from "../services/productService";

import { getVendors } from "../services/vendorService";

import {
  createPurchaseOrder,
  updatePurchaseOrder,
} from "../services/purchaseOrderService";

function PurchaseOrderForm({
  reloadPurchaseOrders,
  editingOrder,
  setEditingOrder,
}) {
  const [vendors, setVendors] = useState([]);

  const [products, setProducts] = useState([]);

  const [vendorId, setVendorId] = useState("");

  const [items, setItems] = useState([
    {
      productId: "",
      quantity: 1,
      price: 0,
    },
  ]);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (editingOrder) {
      setVendorId(editingOrder.vendor.id);

      setItems(
        editingOrder.items.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
          price: item.price,
        })),
      );
    }
  }, [editingOrder]);

  const loadData = async () => {
    const vendorResponse = await getVendors();

    const productResponse = await getProducts();

    setVendors(vendorResponse.data);

    setProducts(productResponse.data);
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...items];

    updatedItems[index][field] = value;

    if (field === "productId") {
      const selectedProduct = products.find(
        (p) => p.id === parseInt(value),
      );

      updatedItems[index].price = selectedProduct.price;
    }

    setItems(updatedItems);
  };

  const addItem = () => {
    setItems([
      ...items,
      {
        productId: "",
        quantity: 1,
        price: 0,
      },
    ]);
  };

  const removeItem = (index) => {
    const updatedItems = items.filter((_, i) => i !== index);

    setItems(updatedItems);
  };

  const totalAmount = items.reduce(
    (total, item) =>
      total + item.quantity * item.price,
    0,
  );

  const resetForm = () => {
    setVendorId("");

    setItems([
      {
        productId: "",
        quantity: 1,
        price: 0,
      },
    ]);

    setEditingOrder(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      vendorId,
      items,
    };

    if (editingOrder) {
      await updatePurchaseOrder(
        editingOrder.id,
        payload,
      );
    } else {
      await createPurchaseOrder(payload);
    }

    resetForm();

    reloadPurchaseOrders();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 rounded shadow mb-5"
    >
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-2xl font-bold">
          {editingOrder
            ? "Update Purchase Order"
            : "Create Purchase Order"}
        </h2>

        {editingOrder && (
          <button
            type="button"
            onClick={resetForm}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            Cancel Edit
          </button>
        )}
      </div>

      <select
        value={vendorId}
        onChange={(e) =>
          setVendorId(e.target.value)
        }
        className="border p-3 rounded w-full mb-5"
        required
      >
        <option value="">
          Select Vendor
        </option>

        {vendors.map((vendor) => (
          <option
            key={vendor.id}
            value={vendor.id}
          >
            {vendor.vendorName}
          </option>
        ))}
      </select>

      {items.map((item, index) => (
        <div
          key={index}
          className="grid grid-cols-4 gap-4 mb-4"
        >
          <select
            value={item.productId}
            onChange={(e) =>
              handleItemChange(
                index,
                "productId",
                e.target.value,
              )
            }
            className="border p-2 rounded"
            required
          >
            <option value="">
              Select Product
            </option>

            {products.map((product) => (
              <option
                key={product.id}
                value={product.id}
              >
                {product.productName}
              </option>
            ))}
          </select>

          <input
            type="number"
            value={item.quantity}
            min="1"
            onChange={(e) =>
              handleItemChange(
                index,
                "quantity",
                e.target.value,
              )
            }
            className="border p-2 rounded"
          />

          <input
            type="number"
            value={item.price}
            readOnly
            className="border p-2 rounded bg-gray-100"
          />

          <button
            type="button"
            onClick={() =>
              removeItem(index)
            }
            className="bg-red-600 text-white rounded"
          >
            Remove
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addItem}
        className="bg-green-600 text-white px-4 py-2 rounded mb-5"
      >
        Add Product
      </button>

      <h3 className="text-2xl font-bold mb-5">
        Total: ₹{totalAmount}
      </h3>

      <button className="bg-blue-600 text-white px-6 py-2 rounded">
        {editingOrder
          ? "Update PO"
          : "Create PO"}
      </button>
    </form>
  );
}

export default PurchaseOrderForm;