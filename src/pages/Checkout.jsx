import { useCart } from "../context/CartContext";

export default function Checkout() {
  const {
    getItemsWithProduct,
    updateItemQuantity,
    removeItemCart,
    getTotalPrice,
    clearCartItems,
  } = useCart();

  const cartItems = getItemsWithProduct();
  const total = getTotalPrice();

  function placeOrder() {
    if (!total) return;
    alert("سفارش شما با موفقیت ثبت شد.");
    clearCartItems();
  }

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">سبد خرید</h1>
        <div className="checkout-container">
          <div className="checkout-items">
            <h2 className="checkout-section-title">محصولات</h2>
            {cartItems.map((item) => (
              <div className="checkout-item" key={item.id}>
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="checkout-item-image"
                />
                <div className="checkout-item-details">
                  <h3 className="checkout-item-name">{item.product.name}</h3>
                  <p className="checkout-item-price">
                    {item.product.price} تومان هرکدام
                  </p>
                </div>
                <div className="checkout-item-controls">
                  <div className="quantity-controls">
                    <button
                      className="quantity-btn"
                      onClick={() =>
                        updateItemQuantity(item.id, item.quantity - 1)
                      }
                    >
                      -
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button
                      className="quantity-btn"
                      onClick={() =>
                        updateItemQuantity(item.id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>

                  <p className="checkout-item-total">
                    {(item.product.price * item.quantity).toFixed(2)} تومان
                  </p>
                  <button
                    className="btn btn-secondary btn-small"
                    onClick={() => removeItemCart(item.id)}
                  >
                    حذف
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="checkout-summary">
            <h2 className="checkout-section-title">قیمت نهایی</h2>
            <div className="checkout-total">
              <p className="checkout-total-label">زیر قیمت نهایی</p>
              <p className="checkout-total-value">{total.toFixed(2)}</p>
            </div>
            <div className="checkout-total">
              <div className="checkout-total-label">قیمت نهایی</div>
              <div className="checkout-total-value checkout-total-final">
                {total.toFixed(2)}
              </div>
            </div>
            <button
              className="btn btn-primary btn-large btn-block"
              onClick={placeOrder}
            >
              سفارش
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
