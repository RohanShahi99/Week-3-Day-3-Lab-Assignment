import React, { Component } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import productsData from "./products";
import NavBar from "./navbar";
import DisplayProducts from "./displayProducts";
import Cart from "./cart";
import SignIn from "./signIn";
import CheckOut from "./checkOut";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      products: productsData,
      fbUser: null,        // stores FB user object after login
    };
  }

  // Handler: increase quantity by 1
  handleAdd = (id) => {
    this.setState((prevState) => ({
      products: prevState.products.map((p) =>
        p.id === id ? { ...p, quantity: p.quantity + 1 } : p
      ),
    }));
  };

  // Handler: decrease quantity by 1, minimum 0
  handleSubtract = (id) => {
    this.setState((prevState) => ({
      products: prevState.products.map((p) =>
        p.id === id && p.quantity > 0
          ? { ...p, quantity: p.quantity - 1 }
          : p
      ),
    }));
  };

  // Called by SignIn after a successful FB (or manual) login
  handleFBLogin = (user) => {
    this.setState({ fbUser: user });
  };

  render() {
    const { products, fbUser } = this.state;

    return (
      <Router>
        {/* Navbar receives products so it can show total quantity */}
        <NavBar products={products} />

        <Routes>
          <Route
            path="/"
            element={
              <DisplayProducts
                products={products}
                handleAdd={this.handleAdd}
                handleSubtract={this.handleSubtract}
              />
            }
          />
          <Route
            path="/cart"
            element={<Cart products={products} />}
          />
          <Route
            path="/signin"
            element={<SignIn onFBLogin={this.handleFBLogin} />}
          />
          <Route
            path="/checkout"
            element={<CheckOut fbUser={fbUser} />}
          />
        </Routes>
      </Router>
    );
  }
}

export default App;