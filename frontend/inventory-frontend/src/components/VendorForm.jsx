import { useState, useEffect } from "react";

import { createVendor, updateVendor } from "../services/vendorService";

function VendorForm({ reloadVendors, editVendor, setEditVendor }) {
  const [vendor, setVendor] = useState({
    vendorName: "",
    email: "",
    phone: "",
    address: "",
    gstNumber: "",
  });

  useEffect(() => {
    if (editVendor) {
      setVendor(editVendor);
    }
  }, [editVendor]);

  const handleChange = (e) => {
    setVendor({
      ...vendor,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editVendor) {
      await updateVendor(editVendor.id, vendor);

      setEditVendor(null);
    } else {
      await createVendor(vendor);
    }

    setVendor({
      vendorName: "",
      email: "",
      phone: "",
      address: "",
      gstNumber: "",
    });

    reloadVendors();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded shadow mb-5">
      <div className="grid grid-cols-2 gap-4">
        <input
          type="text"
          name="vendorName"
          placeholder="Vendor Name"
          value={vendor.vendorName}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={vendor.email}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={vendor.phone}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="gstNumber"
          placeholder="GST Number"
          value={vendor.gstNumber}
          onChange={handleChange}
          className="border p-2 rounded"
        />
      </div>

      <textarea
        name="address"
        placeholder="Address"
        value={vendor.address}
        onChange={handleChange}
        className="border p-2 rounded w-full mt-4"
      />

      <button className="bg-blue-600 text-white px-5 py-2 rounded mt-4">
        {editVendor ? "Update Vendor" : "Add Vendor"}
      </button>
    </form>
  );
}

export default VendorForm;
