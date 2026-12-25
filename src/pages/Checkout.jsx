import React, { useState } from "react";
import { Footer, Navbar } from "../components";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { orderService } from "../api/order.service.ts";
//import { delAllCart } from "../redux/action";

const SHIPPING_PRICE = 30;

const Checkout = () => {
  const state = useSelector((state) => state.handleCart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [address, setAddress] = useState({
    firstName: "test",
    lastName: "test",
    email: "test@gmail.com",
    phone: "0763456276",
    address: "test",
    address2: "test",
    country: "Morocco",
    city: "test",
    zip: "test",
  });

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };

  const EmptyCart = () => {
    return (
      <div className="container">
        <div className="row">
          <div className="col-md-12 py-5 bg-light text-center">
            <h4 className="p-3 display-5">No item in Cart</h4>
            <Link to="/" className="btn btn-outline-dark mx-4">
              <i className="fa fa-arrow-left"></i> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  };

  const ShowCheckout = () => {
    const subtotal = state.reduce(
      (total, item) => total + Number(item.price) * item.qty,
      0,
    );

    const totalItems = state.reduce((total, item) => total + item.qty, 0);

    const total = subtotal + SHIPPING_PRICE;

    const handleSubmit = async (e) => {
      e.preventDefault();

      setError("");

      if (!e.currentTarget.checkValidity()) {
        e.currentTarget.classList.add("was-validated");
        return;
      }

      setLoading(true);

      try {
        const token = localStorage.getItem("token");

        const orderData = {
          items: state.map((item) => ({
            productId: item.id,
            quantity: item.qty,
            productName: item.title,
            unitPrice: item.price,
          })),

          shippingAddress: {
            fullName: `${address.firstName} ${address.lastName}`,
            phone: address.phone,
            street: address.address2
              ? `${address.address}, ${address.address2}`
              : address.address,
            city: address.city,
            postalCode: address.zip,
          },

          paymentMethod: "CASH_ON_DELIVERY",
        };

        const order = await orderService.createOrder(orderData, token);

        // Clear Redux cart only after successful order creation.
        //dispatch(delAllCart());

        // If your cart action does not synchronize localStorage,
        // clear the corresponding cart storage key here.

        navigate(`/orders/${order.id}`);
      } catch (err) {
        setError(
          err.message || "Something went wrong while placing your order.",
        );
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="container py-5">
        <div className="row my-4">
          {/* Order Summary */}
          <div className="col-md-5 col-lg-4 order-md-last">
            <div className="card mb-4">
              <div className="card-header py-3 bg-light">
                <h5 className="mb-0">Order Summary</h5>
              </div>

              <div className="card-body">
                <ul className="list-group list-group-flush">
                  <li className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 pb-0">
                    Products ({totalItems})<span>${subtotal.toFixed(2)}</span>
                  </li>

                  <li className="list-group-item d-flex justify-content-between align-items-center px-0">
                    Shipping
                    <span>${SHIPPING_PRICE.toFixed(2)}</span>
                  </li>

                  <li className="list-group-item d-flex justify-content-between align-items-center border-0 px-0 mb-3">
                    <strong>Total amount</strong>
                    <strong>${total.toFixed(2)}</strong>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Checkout Form */}
          <div className="col-md-7 col-lg-8">
            <div className="card mb-4">
              <div className="card-header py-3">
                <h4 className="mb-0">Delivery Address</h4>
              </div>

              <div className="card-body">
                <form
                  className="needs-validation"
                  noValidate
                  onSubmit={handleSubmit}
                >
                  <div className="row g-3">
                    <div className="col-sm-6 my-1">
                      <label htmlFor="firstName" className="form-label">
                        First name
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        id="firstName"
                        name="firstName"
                        value={address.firstName}
                        onChange={handleChange}
                        required
                      />

                      <div className="invalid-feedback">
                        Valid first name is required.
                      </div>
                    </div>

                    <div className="col-sm-6 my-1">
                      <label htmlFor="lastName" className="form-label">
                        Last name
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        id="lastName"
                        name="lastName"
                        value={address.lastName}
                        onChange={handleChange}
                        required
                      />

                      <div className="invalid-feedback">
                        Valid last name is required.
                      </div>
                    </div>

                    <div className="col-12 my-1">
                      <label htmlFor="email" className="form-label">
                        Email
                      </label>

                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={address.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                      />

                      <div className="invalid-feedback">
                        Please enter a valid email address.
                      </div>
                    </div>

                    <div className="col-12 my-1">
                      <label htmlFor="phone" className="form-label">
                        Phone number
                      </label>

                      <input
                        type="tel"
                        className="form-control"
                        id="phone"
                        name="phone"
                        value={address.phone}
                        onChange={handleChange}
                        required
                      />

                      <div className="invalid-feedback">
                        Please enter your phone number.
                      </div>
                    </div>

                    <div className="col-12 my-1">
                      <label htmlFor="address" className="form-label">
                        Address
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        id="address"
                        name="address"
                        value={address.address}
                        onChange={handleChange}
                        placeholder="Street address"
                        required
                      />

                      <div className="invalid-feedback">
                        Please enter your shipping address.
                      </div>
                    </div>

                    <div className="col-12">
                      <label htmlFor="address2" className="form-label">
                        Address 2 <span className="text-muted">(Optional)</span>
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        id="address2"
                        name="address2"
                        value={address.address2}
                        onChange={handleChange}
                        placeholder="Apartment or suite"
                      />
                    </div>

                    <div className="col-md-5 my-1">
                      <label htmlFor="country" className="form-label">
                        Country
                      </label>

                      <select
                        className="form-select"
                        id="country"
                        name="country"
                        value={address.country}
                        onChange={handleChange}
                        required
                      >
                        <option value="Morocco">Morocco</option>
                      </select>
                    </div>

                    <div className="col-md-4 my-1">
                      <label htmlFor="city" className="form-label">
                        City
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        id="city"
                        name="city"
                        value={address.city}
                        onChange={handleChange}
                        required
                      />

                      <div className="invalid-feedback">
                        Please enter your city.
                      </div>
                    </div>

                    <div className="col-md-3 my-1">
                      <label htmlFor="zip" className="form-label">
                        Zip
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        id="zip"
                        name="zip"
                        value={address.zip}
                        onChange={handleChange}
                        required
                      />

                      <div className="invalid-feedback">Zip code required.</div>
                    </div>
                  </div>

                  <hr className="my-4" />

                  {/* Payment */}
                  <h4 className="mb-3">Payment</h4>

                  <div className="card bg-light border-0">
                    <div className="card-body">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          id="cashOnDelivery"
                          name="paymentMethod"
                          checked
                          readOnly
                        />

                        <label
                          className="form-check-label fw-bold"
                          htmlFor="cashOnDelivery"
                        >
                          Cash on Delivery
                        </label>
                      </div>

                      <p className="text-muted small mt-2 mb-0">
                        Pay for your order when it arrives at your address.
                      </p>
                    </div>
                  </div>

                  <hr className="my-4" />

                  {error && (
                    <div className="alert alert-danger" role="alert">
                      {error}
                    </div>
                  )}

                  <button
                    className="w-100 btn btn-primary"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? "Placing your order..." : "Place Order"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <Navbar />

      <div className="container my-3 py-3">
        <h1 className="text-center">Checkout</h1>
        <hr />

        {state.length ? <ShowCheckout /> : <EmptyCart />}
      </div>

      <Footer />
    </>
  );
};

export default Checkout;
