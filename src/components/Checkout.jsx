import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Footer, Navbar } from "../components";
import { Link, useNavigate } from "react-router-dom";

const Checkout = () => {
  const state = useSelector((state) => state.handleCart);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    cardName: "",
    cardNumber: "",
    expMonth: "",
    expYear: "",
    cvv: ""
  });
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Calculate totals
  let subtotal = 0;
  let totalItems = 0;
  const shipping = 30.0;
  const taxRate = 0.08;
  
  state.forEach((item) => {
    subtotal += item.price * item.qty;
    totalItems += item.qty;
  });
  
  const tax = subtotal * taxRate;
  const total = subtotal + shipping + tax;
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (currentStep === 1) {
      setCurrentStep(2);
      window.scrollTo(0, 0);
    } else {
      // Process payment
      setIsProcessing(true);
      
      // Simulate payment processing
      setTimeout(() => {
        setIsProcessing(false);
        navigate("/order-confirmation", { 
          state: { 
            orderNumber: "ORD-" + Math.floor(Math.random() * 1000000),
            total: total.toFixed(2),
            items: state
          } 
        });
      }, 2000);
    }
  };
  
  const renderOrderSummary = () => {
    return (
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-header bg-white py-3">
          <h5 className="mb-0 fw-bold">Order Summary</h5>
        </div>
        <div className="card-body">
          <div className="d-flex justify-content-between mb-2">
            <span>Products ({totalItems})</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="d-flex justify-content-between mb-2">
            <span>Shipping</span>
            <span>${shipping.toFixed(2)}</span>
          </div>
          <div className="d-flex justify-content-between mb-2">
            <span>Tax (8%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <hr />
          <div className="d-flex justify-content-between mb-0">
            <span className="fw-bold">Total</span>
            <span className="fw-bold">${total.toFixed(2)}</span>
          </div>
        </div>
        <div className="card-footer bg-white text-center border-top-0">
          <p className="small text-muted mb-0">You can review your order before paying</p>
        </div>
      </div>
    );
  };
  
  const renderShippingForm = () => {
    return (
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white py-3">
          <h5 className="mb-0 fw-bold">Shipping Information</h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label htmlFor="firstName" className="form-label">First name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  id="firstName" 
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="col-md-6">
                <label htmlFor="lastName" className="form-label">Last name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  id="lastName" 
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="col-12">
                <label htmlFor="email" className="form-label">Email</label>
                <input 
                  type="email" 
                  className="form-control" 
                  id="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="col-12">
                <label htmlFor="address" className="form-label">Address</label>
                <input 
                  type="text" 
                  className="form-control" 
                  id="address" 
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="col-md-5">
                <label htmlFor="city" className="form-label">City</label>
                <input 
                  type="text" 
                  className="form-control" 
                  id="city" 
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="col-md-4">
                <label htmlFor="state" className="form-label">State</label>
                <select 
                  className="form-select" 
                  id="state" 
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose...</option>
                  <option value="CA">California</option>
                  <option value="NY">New York</option>
                  <option value="TX">Texas</option>
                  <option value="FL">Florida</option>
                  <option value="IL">Illinois</option>
                </select>
              </div>
              <div className="col-md-3">
                <label htmlFor="zip" className="form-label">Zip</label>
                <input 
                  type="text" 
                  className="form-control" 
                  id="zip" 
                  name="zip"
                  value={formData.zip}
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>
            <hr className="my-4" />
            <div className="d-grid">
              <button type="submit" className="btn btn-dark btn-lg py-3">
                Continue to Payment <i className="fas fa-arrow-right ms-2"></i>
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };
  
  const renderPaymentForm = () => {
    return (
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white py-3">
          <h5 className="mb-0 fw-bold">Payment Information</h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6 mb-3">
                <label htmlFor="cardName" className="form-label">Name on card</label>
                <input 
                  type="text" 
                  className="form-control" 
                  id="cardName" 
                  name="cardName"
                  value={formData.cardName}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="cardNumber" className="form-label">Card number</label>
                <input 
                  type="text" 
                  className="form-control" 
                  id="cardNumber" 
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  placeholder="XXXX XXXX XXXX XXXX"
                  required 
                />
              </div>
              <div className="col-md-4 mb-3">
                <label htmlFor="expMonth" className="form-label">Exp Month</label>
                <select 
                  className="form-select" 
                  id="expMonth" 
                  name="expMonth"
                  value={formData.expMonth}
                  onChange={handleChange}
                  required
                >
                  <option value="">Month</option>
                  <option value="01">01</option>
                  <option value="02">02</option>
                  <option value="03">03</option>
                  <option value="04">04</option>
                  <option value="05">05</option>
                  <option value="06">06</option>
                  <option value="07">07</option>
                  <option value="08">08</option>
                  <option value="09">09</option>
                  <option value="10">10</option>
                  <option value="11">11</option>
                  <option value="12">12</option>
                </select>
              </div>
              <div className="col-md-4 mb-3">
                <label htmlFor="expYear" className="form-label">Exp Year</label>
                <select 
                  className="form-select" 
                  id="expYear" 
                  name="expYear"
                  value={formData.expYear}
                  onChange={handleChange}
                  required
                >
                  <option value="">Year</option>
                  <option value="2025">2025</option>
                  <option value="2026">2026</option>
                  <option value="2027">2027</option>
                  <option value="2028">2028</option>
                  <option value="2029">2029</option>
                  <option value="2030">2030</option>
                </select>
              </div>
              <div className="col-md-4 mb-3">
                <label htmlFor="cvv" className="form-label">CVV</label>
                <input 
                  type="text" 
                  className="form-control" 
                  id="cvv" 
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleChange}
                  placeholder="123"
                  required 
                />
              </div>
            </div>
            
            <div className="my-4">
              <div className="form-check">
                <input 
                  type="checkbox" 
                  className="form-check-input" 
                  id="save-info" 
                  required
                />
                <label className="form-check-label" htmlFor="save-info">
                  I confirm my order and agree to the terms and conditions
                </label>
              </div>
            </div>
            
            <div className="d-grid mb-3">
              <button 
                type="submit" 
                className="btn btn-dark btn-lg py-3" 
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <span>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Processing...
                  </span>
                ) : (
                  <span>Place Order - ${total.toFixed(2)}</span>
                )}
              </button>
            </div>
            
            <div className="text-center">
              <button 
                type="button" 
                className="btn btn-link text-muted" 
                onClick={() => setCurrentStep(1)}
                disabled={isProcessing}
              >
                <i className="fas fa-arrow-left me-2"></i> Back to shipping
              </button>
            </div>
            
            <div className="mt-4 text-center">
              <img src="/api/placeholder/240/30" alt="Payment methods" className="img-fluid" />
              <p className="small text-muted mt-2 mb-0">All transactions are secure and encrypted</p>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const EmptyCart = () => {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 py-5 bg-light text-center rounded shadow-sm">
            <i className="fa fa-shopping-cart fa-4x mb-3 text-muted"></i>
            <h2 className="mb-4">Your Cart is Empty</h2>
            <p className="text-muted mb-4">You need to add items to your cart before checking out.</p>
            <Link to="/" className="btn btn-dark btn-lg px-4 py-2">
              <i className="fa fa-arrow-left me-2"></i> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  };

  if (state.length === 0) {
    return (
      <>
        <Navbar />
        <EmptyCart />
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container py-4">
        <div className="row mb-4">
          <div className="col-md-8 mx-auto">
            <h2 className="text-center fw-bold mb-4">Checkout</h2>
            <div className="d-flex justify-content-center mb-4">
              <div className="checkout-progress">
                <div className={`progress-step ${currentStep >= 1 ? 'active' : ''}`}>
                  <div className="step-number">1</div>
                  <div className="step-text">Shipping</div>
                </div>
                <div className="progress-line"></div>
                <div className={`progress-step ${currentStep >= 2 ? 'active' : ''}`}>
                  <div className="step-number">2</div>
                  <div className="step-text">Payment</div>
                </div>
                <div className="progress-line"></div>
                <div className={`progress-step ${isProcessing ? 'processing' : ''}`}>
                  <div className="step-number">3</div>
                  <div className="step-text">Confirmation</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-lg-8">
            {currentStep === 1 ? renderShippingForm() : renderPaymentForm()}
          </div>
          <div className="col-lg-4">
            {renderOrderSummary()}
            <div className="card border-0 shadow-sm">
              <div className="card-body p-3">
                <h6 className="mb-3 fw-bold">Order Items ({totalItems})</h6>
                {state.map((item) => (
                  <div key={item.id} className="d-flex align-items-center mb-3">
                    <div className="flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="img-fluid rounded" 
                        style={{ width: "50px", height: "50px", objectFit: "contain" }} 
                      />
                    </div>
                    <div className="flex-grow-1 ms-3">
                      <h6 className="small text-truncate mb-0">{item.title}</h6>
                      <p className="small text-muted mb-0">Qty: {item.qty} x ${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .checkout-progress {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          max-width: 500px;
        }
        
        .progress-step {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        
        .step-number {
          width: 35px;
          height: 35px;
          border-radius: 50%;
          background-color: #e9ecef;
          color: #6c757d;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          margin-bottom: 5px;
        }
        
        .progress-step.active .step-number {
          background-color: #212529;
          color: white;
        }
        
        .progress-step.processing .step-number {
          background-color: #ffc107;
          color: #212529;
        }
        
        .progress-line {
          flex-grow: 1;
          height: 3px;
          background-color: #e9ecef;
          margin: 0 10px;
          margin-bottom: 25px;
        }
      `}</style>
      <Footer />
    </>
  );
};

export default Checkout;