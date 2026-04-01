import React from "react";
import { useNavigate } from "react-router-dom";
import { Navbar, Container } from "react-bootstrap";

function NavBar({ products }) {
  const navigate = useNavigate();

  const totalQuantity = products.reduce((sum, p) => sum + p.quantity, 0);

  return (
    <Navbar style={{ backgroundColor: "#00bcd4" }} variant="dark">
      <Container fluid>
        {/* Logo — clicking returns to home */}
        <Navbar.Brand
          onClick={() => navigate("/")}
          style={{ cursor: "pointer", fontWeight: "bold", fontSize: "1.4rem" }}
        >
          Shop 2{" "}
          <span
            style={{
              backgroundColor: "white",
              color: "#00bcd4",
              borderRadius: "50%",
              padding: "1px 7px",
              fontWeight: "bold",
            }}
          >
            R
          </span>
          eact
        </Navbar.Brand>

        {/* Cart icon — clicking navigates to cart */}
        <span
          onClick={() => navigate("/cart")}
          style={{ cursor: "pointer", color: "white", fontSize: "1rem" }}
        >
          <i className="fas fa-shopping-cart" style={{ marginRight: "6px" }}>🛒</i>
          {totalQuantity} items
        </span>
      </Container>
    </Navbar>
  );
}

export default NavBar;