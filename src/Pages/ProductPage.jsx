import useProducts from "../hooks/useProducts";
import ProductList from "../components/ProductList";

export default function ProductsPage() {

  const { products } = useProducts();

  return (
    <div>
      <h1>Products</h1>
      <ProductList products={products} />
    </div>
  );

}