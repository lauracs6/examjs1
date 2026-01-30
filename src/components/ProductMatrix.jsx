import Product from "./Product.jsx";

export default function ProductMatrix({products, onDelete}) {
  return (
    <section className="product-matrix" id="grid-cheeses">
      {Array.isArray(products) && products.map((product) => (
        <Product key={product.id} product={product} onDelete={onDelete} /> 
      ))}
    </section>
  );
}
