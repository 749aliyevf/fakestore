import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Home() {
  const [data, setData] = useState([]);
  const nav = useNavigate();

 
  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setData(res.data))
      .catch(err => console.error("Error fetching data:", err));
  }, []); 
  return (
    <div className="home-page">
      {}
      <div className="display-4 bg-dark text-light p-3 text-center header-style">MyShop</div>
      
      {}
      <div className="container my-5">
        <div className="row g-4 justify-content-center">
          {data.length === 0 ? (
            <div className="text-center mt-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-2">Məhsullar yüklənir...</p>
            </div>
          ) : (
            data.map((product) => (
              <div 
                className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex align-items-stretch" 
                key={product.id}
              >
                {}
                <div 
                  className="card product-card h-100 shadow-sm transition-shadow" 
                  onClick={() => nav(`/product/${product.id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="card-body d-flex flex-column">
                    <div className="text-center mb-3 product-image-container">
                       <img 
                        src={product.image} 
                        className="card-img-top product-image" 
                        alt={product.title} 
                      />
                    </div>
                    <h5 className="card-title product-title mt-auto">{product.title}</h5>
                    <p className="card-text text-muted product-category">{product.category}</p>
                    <h4 className="price-tag mt-2 text-danger fw-bold">{product.price.toFixed(2)} $</h4>
                    <button className="btn btn-dark mt-3">Ətraflı bax</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {}
      <div className="bg-dark text-light p-3 text-center footer-style mt-auto">Design by NoName &copy; 2025</div>
    </div>
  );
}

export default Home;