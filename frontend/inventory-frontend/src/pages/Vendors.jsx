import { useEffect, useState } from "react";

import VendorForm from "../components/VendorForm";

import { getVendors, deleteVendor } from "../services/vendorService";

function Vendors() {
  const [vendors, setVendors] = useState([]);

  const [editVendor, setEditVendor] = useState(null);

  useEffect(() => {
    loadVendors();
  }, []);

  const loadVendors = async () => {
    const response = await getVendors();

    setVendors(response.data);
  };

  const handleDelete = async (id) => {
    await deleteVendor(id);

    loadVendors();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-5">Vendors</h1>

      <VendorForm
        reloadVendors={loadVendors}
        editVendor={editVendor}
        setEditVendor={setEditVendor}
      />

      <table className="w-full bg-white rounded shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3">Vendor</th>
            <th className="p-3">Email</th>
            <th className="p-3">Phone</th>
            <th className="p-3">GST</th>
            <th className="p-3">Action</th>
          </tr>
        </thead>

        <tbody>
          {vendors.map((vendor) => (
            <tr key={vendor.id}>
              <td className="p-3">{vendor.vendorName}</td>

              <td className="p-3">{vendor.email}</td>

              <td className="p-3">{vendor.phone}</td>

              <td className="p-3">{vendor.gstNumber}</td>

              <td className="p-3 flex gap-2">
                <button
                  onClick={() => setEditVendor(vendor)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(vendor.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Vendors;
