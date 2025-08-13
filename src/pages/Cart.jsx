import React from "react";
import { Footer, Navbar } from "../components";
import { useSelector, useDispatch } from "react-redux";
import { addCart, delCart } from "../redux/action";
import { Link } from "react-router-dom";

const Cart = () => {
  const state = useSelector((state) => state.handleCart);
  const dispatch = useDispatch();

  const EmptyCart = () => {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 py-5 bg-light text-center rounded shadow-sm">
            <i className="fa fa-shopping-cart fa-4x mb-3 text-muted"></i>
            <h2 className="mb-4">Your Cart is Empty</h2>
            <p className="text-muted mb-4">Looks like you haven't added any items to your cart yet.</p>
            <Link to="/" className="btn btn-dark btn-lg px-4 py-2">
              <i className="fa fa-arrow-left me-2"></i> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  };

  const addItem = (product) => {
    dispatch(addCart(product));
  };
  
  const removeItem = (product) => {
    dispatch(delCart(product));
  };

  const ShowCart = () => {
    let subtotal = 0;
    let shipping = 30.0;
    let totalItems = 0;
    
    state.forEach((item) => {
      subtotal += item.price * item.qty;
      totalItems += item.qty;
    });

    return (
      <div className="container py-4">
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white py-3">
                <h5 className="mb-0 fw-bold">Shopping Cart ({totalItems} items)</h5>
              </div>
              <div className="card-body">
                {state.map((item) => (
                  <div key={item.id} className="row mb-4 align-items-center border-bottom pb-4">
                    <div className="col-md-2 col-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="img-fluid rounded"
                        style={{ maxHeight: "80px", objectFit: "contain" }}
                      />
                    </div>
                    <div className="col-md-5 col-8">
                      <h6 className="text-truncate fw-bold">{item.title}</h6>
                      <p className="small text-muted mb-0">${item.price}</p>
                    </div>
                    <div className="col-md-3 col-6 mt-3 mt-md-0">
                      <div className="d-flex align-items-center justify-content-center">
                        <button
                          className="btn btn-sm btn-outline-dark"
                          onClick={() => removeItem(item)}
                        >
                          <i className="fas fa-minus"></i>
                        </button>
                        <span className="mx-3 fw-bold">{item.qty}</span>
                        <button
                          className="btn btn-sm btn-outline-dark"
                          onClick={() => addItem(item)}
                        >
                          <i className="fas fa-plus"></i>
                        </button>
                      </div>
                    </div>
                    <div className="col-md-2 col-6 mt-3 mt-md-0 text-end">
                      <p className="fw-bold mb-0">${(item.price * item.qty).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white py-3">
                <h5 className="mb-0 fw-bold">Order Summary</h5>
              </div>
              <div className="card-body">
                <div className="d-flex justify-content-between mb-3">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span>Tax</span>
                  <span>${(subtotal * 0.08).toFixed(2)}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-4">
                  <span className="fw-bold">Total</span>
                  <span className="fw-bold">${(subtotal + shipping + subtotal * 0.08).toFixed(2)}</span>
                </div>
                <div className="d-grid">
                  <Link to="/checkout" className="btn btn-dark btn-lg py-3">
                    Proceed to Checkout <i className="fas fa-arrow-right ms-2"></i>
                  </Link>
                </div>
                <div className="mt-3 text-center">
                 
                  <p className="small text-muted mt-2 mb-0">Secure checkout</p>
                </div>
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
      <div className="container py-4">
        <h2 className="text-center fw-bold mb-4">Your Shopping Cart</h2>
        {state.length > 0 ? <ShowCart /> : <EmptyCart />}
      </div>
      <Footer />
    </>
  );
};

export default Cart;