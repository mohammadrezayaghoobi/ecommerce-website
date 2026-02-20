import { Link } from "react-router-dom";
import { getProducts } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const products = getProducts();

  return (
    <div className="page">
      <div className="home-hero">
        <h2 className="home-title">به فروشگاه شرکت فرابال صنعت خوش آمدید.</h2>
        <p className="home-subtitle">با ضمانت و کیفیت مناسب خرید کنید.</p>
      </div>
      <div className="container">
        <h3 className="page-title">محصولات ما</h3>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      </div>
    </div>
  );
}
