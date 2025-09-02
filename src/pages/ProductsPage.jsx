import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Phone", price: 800 },
  { id: 3, name: "Headphones", price: 200 },
];

const ProductsPage = () => {
  return (
    <div className="container">
      <h2>Products</h2>
      <div className="grid">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
};

export default ProductsPage;
