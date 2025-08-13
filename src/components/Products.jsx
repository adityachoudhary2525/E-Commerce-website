import React, { useState, useEffect, } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const Products = () => {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  let componentMounted = true;

  const dispatch = useDispatch();

  const addProduct = (product) => {
    dispatch(addCart(product));
    toast.success(`${product.title.substring(0, 15)}... added to cart`);
  };

  // Additional electronics products to supplement the API data
  const additionalElectronics = [
    {
      id: 101,
      title: "Smart Home Hub",
      price: 129.99,
      description: "Control all your smart devices with this central hub featuring voice control and automation capabilities.",
      category: "electronics",
      image: "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg", 
      rating: { rate: 4.8, count: 89 }
    },
    {
      id: 103,
      title: "Ultra HD Webcam",
      price: 69.99,
      description: "4K webcam with auto-focus, lighting correction, and dual microphones for crystal clear video calls.",
      category: "electronics",
      image: "https://m.media-amazon.com/images/I/71SAamTGWQL._SX679_.jpg", 
      rating: { rate: 4.5, count: 78 }
    },
    {
      id: 104,
      title: "Gaming Mechanical Keyboard",
      price: 119.99,
      description: "RGB backlit mechanical keyboard with customizable keys and anti-ghosting technology for gamers.",
      category: "electronics",
      image:" https://images-cdn.ubuy.co.in/63400c68afe02d2b0c7aeb85-mechanical-gaming-keyboard-87-keys-small.jpg",
      rating: { rate: 4.6, count: 112 }
    }
  ];

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      try {
        const response = await fetch("https://fakestoreapi.com/products/");
        if (componentMounted) {
          const apiProducts = await response.json();
          
          // Combine API products with additional electronics
          const allProducts = [...apiProducts, ...additionalElectronics];
          
          setData(allProducts);
          setFilter(allProducts);
          setLoading(false);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
        setLoading(false);
      }

      return () => {
        componentMounted= false; 
      };
    };

    getProducts();
  }, []);

  const Loading = () => {
    return (
      <>
        <div className="col-12 py-5 text-center">
          <Skeleton height={40} width={560} />
        </div>
        {[...Array(6)].map((_, index) => (
          <div key={index} className="col-md-4 col-sm-6 col-12 mb-4">
            <Skeleton height={450} />
          </div>
        ))}
      </>
    );
  };

  const filterProduct = (cat) => {
    setActiveCategory(cat);
    if (cat === "all") {
      setFilter(data);
    } else {
      const updatedList = data.filter((item) => item.category === cat);
      setFilter(updatedList);
    }
  };

  const CategoryButton = ({ category, label }) => {
    return (
      <button
        className={`btn ${
          activeCategory === category 
            ? "btn-dark" 
            : "btn-outline-dark"
        } btn-sm m-2`}
        onClick={() => filterProduct(category)}
      >
        {label}
      </button>
    );
  };

  const ShowProducts = () => {
    return (
      <>
        <div className="buttons text-center py-4">
          <CategoryButton category="all" label="All Products" />
          <CategoryButton category="men's clothing" label="Men's Clothing" />
          <CategoryButton category="women's clothing" label="Women's Clothing" />
          <CategoryButton category="jewelery" label="Jewelery" />
          <CategoryButton category="electronics" label="Electronics" />
        </div>

        {filter.length > 0 ? (
          filter.map((product) => (
            <div
              id={product.id}
              key={product.id}
              className="col-md-4 col-sm-6 col-12 mb-4"
            >
              <div className="card h-100 shadow-sm product-card">
                <div className="img-container text-center p-3" style={{ height: "280px" }}>
                  <img
                    className="card-img-top product-image"
                    src={product.image}
                    alt={product.title}
                    style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
                  />
                </div>
                <div className="card-body d-flex flex-column">
                  <div className="mb-2">
                    <span className="badge bg-light text-dark">{product.category}</span>
                  </div>
                  <h5 className="card-title fw-bold">{product.title.length > 25 ? `${product.title.substring(0, 25)}...` : product.title}</h5>
                  <p className="card-text text-muted" style={{ fontSize: "0.9rem", flexGrow: 1 }}>
                    {product.description.substring(0, 80)}...
                  </p>
                  <div className="d-flex justify-content-between align-items-center mt-2">
                    <h5 className="text-dark mb-0">${product.price}</h5>
                    {product.rating && (
                      <div className="d-flex align-items-center">
                        <span className="text-warning me-1">★</span>
                        <small>{product.rating.rate} <span className="text-muted">({product.rating.count})</span></small>
                      </div>
                    )}
                  </div>
                </div>
                <div className="card-footer bg-white border-top-0 d-flex justify-content-between p-3">
                  <Link
                    to={`/product/${product.id}`}
                    className="btn btn-outline-dark flex-grow-1 me-2"
                  >
                    <i className="fa fa-shopping-cart me-1"></i> Buy Now
                  </Link>
                  <button
                    className="btn btn-dark flex-grow-1"
                    onClick={() => addProduct(product)}
                  >
                    <i className="fa fa-cart-plus me-1"></i> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5">
            <h4>No products found in this category.</h4>
          </div>
        )}
      </>
    );
  };

  return (
    <>
      <div className="container my-4 py-4">
        <div className="row">
          <div className="col-12 mb-4">
            <h2 className="display-5 text-center fw-bold">Our Products</h2>
            <p className="text-center text-muted">Discover our selection of high-quality products</p>
            <hr className="my-4" />
          </div>
        </div>
        <div className="row justify-content-center">
          {loading ? <Loading /> : <ShowProducts />}
        </div>
      </div>

      <style jsx="true">{`
        .product-card {
          transition: all 0.3s ease;
          border-radius: 8px;
          overflow: hidden;
        }
        
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
        }
        
        .product-image {
          transition: all 0.3s ease;
        }
        
        .product-card:hover .product-image {
          transform: scale(1.05);
        }
        
        .card-footer {
          border-radius: 0 0 8px 8px;
        }
      `}</style>
    </>
  );
};

export default Products;