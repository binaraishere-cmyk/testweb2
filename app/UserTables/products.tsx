
import { getProducts } from "../action"


async function Products() {
  const product = await getProducts()
  return (
    <div className="py-10 px-4 font-sans">

      <div className="max-w-4xl mx-auto mt-10">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white text-center">
          Our Products🍗
        </h2>

        {product.length > 0 ? (
          <div className="overflow-x-auto bg-white dark:bg-zinc-900 rounded-lg shadow-lg">
           
            <table className="w-full">
              <thead className="bg-green-600 text-white">
                <tr>
                  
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

{/* simple version eka */}

<table>
  <thead>
    <tr>
      <th>Product Name</th>
      <th>Price</th>
    </tr>
  </thead>
  <tbody>
    {product.map(p => (
      <tr key={p.product_id}>
        <td>{p.product_name ?? "-"}</td>
        <td>{p.price}</td>
      </tr>
    ))}
  </tbody>
</table>







      </div>
    </div>
  )
}

export default Products
