import { addProduct, getProducts } from "../action"

async function Products() {
  const product = await getProducts()
  return (
    <div className="py-10 px-4 font-sans">
      <form action={addProduct} className="flex items-center justify-center mb-10">
        <div className="flex flex-col gap-2 bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Add New Product</h2>

          <label htmlFor="product_name" className="text-gray-700 dark:text-gray-300">Product Name</label>
          <input
            className="p-3 border border-gray-300 dark:border-gray-600 rounded text-black dark:text-white dark:bg-zinc-800"
            name="product_name"
            type="text"
            placeholder="Enter product name"
          />

          <label htmlFor="price" className="text-gray-700 dark:text-gray-300">Price</label>
          <input
            className="p-3 border border-gray-300 dark:border-gray-600 rounded text-black dark:text-white dark:bg-zinc-800"
            name="price"
            type="text"
            placeholder="Enter price"
          />

          <button
            type="submit"
            className="bg-green-600 text-white p-3 rounded mt-4 hover:bg-green-700 transition-colors"
          >
            Add Product
          </button>









        </div>
      </form>

      <div className="max-w-4xl mx-auto mt-10">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white text-center">
          📋 Saved Products ({product.length})
        </h2>

        {product.length > 0 ? (
          <div className="overflow-x-auto bg-white dark:bg-zinc-900 rounded-lg shadow-lg">
            <table className="w-full">
              <thead className="bg-green-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">ID</th>
                  <th className="px-6 py-4 text-left font-semibold">Product Name</th>
                  <th className="px-6 py-4 text-left font-semibold">Price</th>
                </tr>
              </thead>
              <tbody>
                {product.map((product, index) => (
                  <tr
                    key={product.product_id}
                    className={`border-b border-gray-200 dark:border-gray-700 ${index % 2 === 0 ? 'bg-gray-50 dark:bg-zinc-800' : 'bg-white dark:bg-zinc-900'
                      } hover:bg-green-50 dark:hover:bg-zinc-700 transition-colors`}
                  >
                    <td className="px-6 py-4 text-gray-800 dark:text-gray-200 font-medium">
                      {product.product_id}
                    </td>
                    <td className="px-6 py-4 text-gray-800 dark:text-gray-200">
                      {product.product_name || '-'}
                    </td>
                    <td className="px-6 py-4 text-gray-800 dark:text-gray-200">
                      {product.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-gray-500 dark:text-gray-400">
            No products found. Add your first product above!
          </p>
        )}
      </div>
    </div>
  )
}

export default Products
