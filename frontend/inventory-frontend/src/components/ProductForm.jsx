import { useEffect, useState } from "react";

import { createProduct, updateProduct } from "../services/productService";

function ProductForm({ reloadProducts, editProduct, clearEdit }) {
  const [formData, setFormData] = useState({
    productName: "",
    skuCode: "",
    category: "",
    quantity: "",
    minimumStock: "",
    price: "",
  });

  useEffect(() => {
    if (editProduct) {
      setFormData(editProduct);
    }
  }, [editProduct]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editProduct) {
      await updateProduct(editProduct.id, formData);

      clearEdit();
    } else {
      await createProduct(formData);
    }

    setFormData({
      productName: "",
      skuCode: "",
      category: "",
      quantity: "",
      minimumStock: "",
      price: "",
    });

    reloadProducts();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded shadow mb-5">
      <div className="grid grid-cols-2 gap-4">
        <input
          type="text"
          name="productName"
          placeholder="Product Name"
          value={formData.productName}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="skuCode"
          placeholder="SKU Code"
          value={formData.skuCode}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="number"
          name="minimumStock"
          placeholder="Minimum Stock"
          value={formData.minimumStock}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="border p-2 rounded"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
      >
        {editProduct ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
}

export default ProductForm;
