import React from "react";
import { useNavigate } from "react-router-dom";

function Cart({ products = [] }) {
  const navigate = useNavigate();

  // Only show items with quantity >= 1
  const cartItems = products.filter((p) => p.quantity >= 1);
  const totalQuantity = cartItems.reduce((sum, p) => sum + p.quantity, 0);

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto" }}>
      <h5>Your Cart Items</h5>

      {cartItems.length === 0 ? (
        /* ── Empty cart state ── */
        <React.Fragment>
          <p>There are {totalQuantity} items in your cart.</p>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => navigate("/")}
          >
            Continue Shop
          </button>
        </React.Fragment>
      ) : (
        /* ── Cart has items ── */
        <React.Fragment>
          <table className="table table-bordered" style={{ maxWidth: "600px" }}>
            <tbody>
              {cartItems.map((product) => (
                <tr key={product.id}>
                  <td style={{ width: "120px", verticalAlign: "middle" }}>
                    <img src={product.image} alt={product.desc} width="80" />
                    <br />
                    <small>{product.desc}</small>
                  </td>
                  <td style={{ verticalAlign: "middle" }}>
                    <strong>Quantity: {product.quantity}</strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Check Out button — only shown when cart is NOT empty */}
          <button
            className="btn btn-primary btn-sm"
            onClick={() => navigate("/signin")}
          >
            Check Out
          </button>
        </React.Fragment>
      )}
    </div>
  );
}

export default Cart;