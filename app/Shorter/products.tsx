
import { getProducts } from "../action"


async function Products() {
  const product = await getProducts()
  return (
    <div className="py-10 px-4 font-sans">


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
  )
}

export default Products
