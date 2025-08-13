import React from "react";
import { Link, useLocation, Navigate } from "react-router-dom";
import { Footer, Navbar } from "../components";

const OrderConfirmation = () => {
  const location = useLocation();
  
  // If no state data, redirect to home
  if (!location.state || !location.state.orderNumber) {
    return <Navigate to="/" />;
  }
  
  const { orderNumber, total, items } = location.state;
  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 5);
  
  return (
    <>
      <Navbar />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card border-0 shadow">
              <div className="card-body p-5 text-center">
                <div className="mb-4">
                  <div className="success-animation">
                    <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                      <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
                      <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                    </svg>
                  </div>
                </div>
                
                <h1 className="display-6 fw-bold text-success mb-4">Order Confirmed!</h1>
                <h5 className="mb-4">Thank you for your purchase</h5>
                
                <div className="order-info p-4 bg-light rounded mb-4">
                  <div className="row g-3">
                    <div className="col-sm-6 text-sm-start">
                      <p className="text-muted mb-1">Order Number</p>
                      <p className="fw-bold mb-0">{orderNumber}</p>
                    </div>
                    <div className="col-sm-6 text-sm-end">
                      <p className="text-muted mb-1">Total Amount</p>
                      <p className="fw-bold mb-0">${total}</p>
                    </div>
                  </div>
                </div>
                
                <div className="text-start mb-4">
                  <h5 className="mb-3">Order Details</h5>
                  <div className="card">
                    <div className="card-body p-0">
                      <div className="table-responsive">
                        <table className="table table-borderless mb-0">
                          <thead className="bg-light">
                            <tr>
                              <th>Product</th>
                              <th className="text-center">Quantity</th>
                              <th className="text-end">Price</th>
                            </tr>
                          </thead>
                          <tbody>
                            {items.map((item) => (
                              <tr key={item.id}>
                                <td>
                                  <div className="d-flex align-items-center">
                                    <img
                                      src={item.image}
                                      alt={item.title}
                                      className="me-3"
                                      style={{ width: "40px", height: "40px", objectFit: "contain" }}
                                    />
                                    <div className="small">{item.title}</div>
                                  </div>
                                </td>
                                <td className="text-center">{item.qty}</td>
                                <td className="text-end">${(item.price * item.qty).toFixed(2)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="shipping-info p-4 bg-light rounded mb-4 text-start">
                  <h5 className="mb-3">Shipping Information</h5>
                  <p className="mb-1"><strong>Estimated Delivery:</strong> {estimatedDelivery.toLocaleDateString("en-US", { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
                  <p className="mb-0 text-muted small">You will receive an email with tracking information once your order ships.</p>
                </div>
                
                <div className="d-grid gap-2 d-sm-flex justify-content-sm-center mb-2">
                  <Link to="/" className="btn btn-dark btn-lg px-4">
                    Continue Shopping
                  </Link>
                  <button className="btn btn-outline-dark btn-lg px-4" onClick={() => window.print()}>
                    <i className="fas fa-print me-2"></i> Print Receipt
                  </button>
                </div>
                
                <p className="text-muted small mt-4 mb-0">
                  Need help? <Link to="/contact" className="text-decoration-none">Contact our support team</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style >{`
        .success-animation {
          margin: 20px auto;
          width: 80px;
          height: 80px;
          position: relative;
        }
        
        .checkmark {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          stroke-width: 2;
          stroke: #4bb71b;
          stroke-miterlimit: 10;
          box-shadow: inset 0px 0px 0px #4bb71b;
          animation: fill .4s ease-in-out .4s forwards, scale .3s ease-in-out .9s both;
          position: relative;
          top: 0;
          right: 0;
        }
        
        .checkmark-circle {
          stroke-dasharray: 166;
          stroke-dashoffset: 166;
          stroke-width: 2;
          stroke-miterlimit: 10;
          stroke: #4bb71b;
          fill: none;
          animation: stroke 0.6s cubic-bezier(0.65, 0, 0.45, 1) forwards;
        }
        
        .checkmark-check {
          transform-origin: 50% 50%;
          stroke-dasharray: 48;
          stroke-dashoffset: 48;
          stroke-width: 3;
          stroke: #4bb71b;
          animation: stroke 0.3s cubic-bezier(0.65, 0, 0.45, 1) 0.8s forwards;
        }
        
        @keyframes stroke {
          100% {
            stroke-dashoffset: 0;
          }
        }
        
        @keyframes scale {
          0%, 100% {
            transform: none;
          }
          50% {
            transform: scale3d(1.1, 1.1, 1);
          }
        }
        
        @keyframes fill {
          100% {
            box-shadow: inset 0px 0px 0px 30px #4bb71b;
          }
        }
      `}</style>
      <Footer />
    </>
  );
};

export default OrderConfirmation;