import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";

const products = [
  { id: 1, name: "Laptop", price: 1200, description: "High-performance laptop." },
  { id: 2, name: "Phone", price: 800, description: "Smartphone with great camera." },
  { id: 3, name: "Headphones", price: 200, description: "Noise-cancelling headphones." },
];

const ProductDetailsPage = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const dispatch = useDispatch();

  if (!product) return <p>Product not found</p>;

  return (
    <div className="container">
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <h3>${product.price}</h3>
      <button onClick={() => dispatch(addToCart(product))}>Add to Cart</button>
    </div>
  );
};

export default ProductDetailsPage;
