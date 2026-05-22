// import { useEffect, useState } from "react";

// import ProductForm from "../components/ProductForm";

// import { getProducts, deleteProduct } from "../services/productService";

// function Products() {
//   const [products, setProducts] = useState([]);

//   const [search, setSearch] = useState("");

//   const [currentPage, setCurrentPage] = useState(1);

//   const [editProduct, setEditProduct] = useState(null);

//   const itemsPerPage = 5;

//   useEffect(() => {
//     loadProducts();
//   }, []);

//   const loadProducts = async () => {
//     const response = await getProducts();

//     setProducts(response.data);

//     console.log(response.data);
//   };

//   const handleDelete = async (id) => {
//     await deleteProduct(id);

//     loadProducts();
//   };

//   const filteredProducts = products.filter((product) =>
//     product.productName.toLowerCase().includes(search.toLowerCase()),
//   );

//   const lastIndex = currentPage * itemsPerPage;

//   const firstIndex = lastIndex - itemsPerPage;

//   const currentProducts = filteredProducts.slice(firstIndex, lastIndex);

//   return (
//     <div>
//       <h1 className="text-3xl font-bold mb-5">Products</h1>

//       <ProductForm
//         reloadProducts={loadProducts}
//         editProduct={editProduct}
//         clearEdit={() => setEditProduct(null)}
//       />

//       <input
//         type="text"
//         placeholder="Search Product..."
//         className="border p-2 rounded mb-4 w-full"
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <table className="w-full bg-white rounded shadow">
//         <thead className="bg-gray-200">
//           <tr>
//             <th className="p-3">Name</th>

//             <th className="p-3">Category</th>

//             <th className="p-3">Stock</th>

//             <th className="p-3">Price</th>

//             <th className="p-3">Action</th>
//           </tr>
//         </thead>

//         <tbody>
//           {currentProducts.map((product) => (
//             <tr key={product.id} className="border-b">
//               <td className="p-3">{product.productName}</td>

//               <td className="p-3">{product.category}</td>

//               <td className="p-3">
//                 <span
//                   className={
//                     product.quantity < product.minimumStock
//                       ? "text-red-600 font-bold"
//                       : ""
//                   }
//                 >
//                   {product.quantity}
//                 </span>
//               </td>

//               <td className="p-3">₹{product.price}</td>

//               <td className="p-3 flex gap-2">
//                 <button
//                   onClick={() => setEditProduct(product)}
//                   className="bg-yellow-500 text-white px-3 py-1 rounded"
//                 >
//                   Edit
//                 </button>

//                 <button
//                   onClick={() => handleDelete(product.id)}
//                   className="bg-red-600 text-white px-3 py-1 rounded"
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <div className="flex gap-3 mt-5">
//         {[...Array(Math.ceil(filteredProducts.length / itemsPerPage))].map(
//           (_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrentPage(index + 1)}
//               className={`px-3 py-1 rounded ${
//                 currentPage === index + 1
//                   ? "bg-blue-600 text-white"
//                   : "bg-gray-300"
//               }`}
//             >
//               {index + 1}
//             </button>
//           ),
//         )}
//       </div>
//     </div>
//   );
// }

// export default Products;


import { useEffect, useState } from "react";

import ProductForm from "../components/ProductForm";

import {
  getProducts,
  deleteProduct,
} from "../services/productService";

function Products() {
  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [editProduct, setEditProduct] =
    useState(null);

  const itemsPerPage = 5;

  // CURRENT ROLE

  const role = localStorage.getItem("role");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await getProducts();

      setProducts(response.data);

      console.log(response.data);
    } catch (error) {
      console.log(error);

      alert("Failed to load products");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);

      loadProducts();
    } catch (error) {
      alert("Only admin can delete products");
    }
  };

  const filteredProducts = products.filter(
    (product) =>
      product.productName
        .toLowerCase()
        .includes(search.toLowerCase()),
  );

  const lastIndex =
    currentPage * itemsPerPage;

  const firstIndex =
    lastIndex - itemsPerPage;

  const currentProducts =
    filteredProducts.slice(
      firstIndex,
      lastIndex,
    );

  return (
    <div>
      {/* TITLE */}

      <div className="flex justify-between items-center mb-5">
        <h1 className="text-3xl font-bold">
          Products
        </h1>

        <div className="bg-blue-600 text-white px-4 py-2 rounded">
          Role: {role}
        </div>
      </div>

      {/* ONLY ADMIN CAN ADD/UPDATE */}

      {role === "ADMIN" && (
        <ProductForm
          reloadProducts={loadProducts}
          editProduct={editProduct}
          clearEdit={() =>
            setEditProduct(null)
          }
        />
      )}

      {/* SEARCH */}

      <input
        type="text"
        placeholder="Search Product..."
        className="border p-2 rounded mb-4 w-full"
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      {/* TABLE */}

      <table className="w-full bg-white rounded shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3">Name</th>

            <th className="p-3">Category</th>

            <th className="p-3">Stock</th>

            <th className="p-3">Price</th>

            {/* ONLY ADMIN */}

            {role === "ADMIN" && (
              <th className="p-3">
                Action
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {currentProducts.map(
            (product) => (
              <tr
                key={product.id}
                className="border-b"
              >
                <td className="p-3">
                  {product.productName}
                </td>

                <td className="p-3">
                  {product.category}
                </td>

                <td className="p-3">
                  <span
                    className={
                      product.quantity <
                      product.minimumStock
                        ? "text-red-600 font-bold"
                        : ""
                    }
                  >
                    {product.quantity}
                  </span>
                </td>

                <td className="p-3">
                  ₹{product.price}
                </td>

                {/* ONLY ADMIN */}

                {role === "ADMIN" && (
                  <td className="p-3 flex gap-2">
                    <button
                      onClick={() =>
                        setEditProduct(
                          product,
                        )
                      }
                      className="bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(
                          product.id,
                        )
                      }
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ),
          )}
        </tbody>
      </table>

      {/* PAGINATION */}

      <div className="flex gap-3 mt-5">
        {[
          ...Array(
            Math.ceil(
              filteredProducts.length /
                itemsPerPage,
            ),
          ),
        ].map((_, index) => (
          <button
            key={index}
            onClick={() =>
              setCurrentPage(index + 1)
            }
            className={`px-3 py-1 rounded ${
              currentPage === index + 1
                ? "bg-blue-600 text-white"
                : "bg-gray-300"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Products;
