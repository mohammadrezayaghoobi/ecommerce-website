import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart, cartItems } = useCart();
  const productInCart = cartItems.find((item) => item.id === product.id);

  const productQuantityLabel = productInCart
    ? `(${productInCart.quantity})`
    : "";

  return (
    <div className="product-card">
      <img
        src={product.image}
        className="product-card-image"
        alt={product.name}
      />
      <div className="product-card-content">
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-price">{product.price} تومان</p>

        <div className="product-card-actions">
          <Link className="btn btn-secondary" to={`/products/${product.id}`}>
            مشاهده جزئیات
          </Link>
          <button
            className="btn btn-primary"
            onClick={() => addToCart(product.id)}
          >
            افزودن به سبد {productQuantityLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
