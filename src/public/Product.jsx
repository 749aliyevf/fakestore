import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function Product() {
  const { id } = useParams(); 
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setError(false);
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching product details:", err);
        setError(true);
        setLoading(false);
      });
  }, [id]); 
  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Yüklənir...</span>
        </div>
        <p className="mt-2">Məhsul detalları yüklənir...</p>
      </div>
    );
  }


  if (error || !product) {
    return (
      <div className="container mt-5 text-center">
        <div className="alert alert-danger" role="alert">
          Məhsul tapılmadı və ya məlumat yüklənərkən xəta baş verdi.
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Ana Səhifəyə Qayıt
        </button>
      </div>
    );
  }


  return (
    <div className="product-detail-page">
        {}
        <div className="display-4 bg-dark text-light p-3 text-center header-style">
            MyShop - Məhsul Detalları
        </div>

        <div className="container my-5">
            <button className="btn btn-outline-dark mb-4" onClick={() => navigate('/')}>
                &larr; Bütün Məhsullara Qayıt
            </button>
            
            <div className="row">
                {}
                <div className="col-md-5">
                    <div className="product-image-large-container p-3 border rounded shadow-sm d-flex align-items-center justify-content-center">
                        <img 
                            src={product.image} 
                            alt={product.title} 
                            className="img-fluid product-image-large" 
                        />
                    </div>
                </div>

                {}
                <div className="col-md-7">
                    <h1 className="display-5 mb-3">{product.title}</h1>
                    <p className="lead text-muted">{product.category}</p>
                    
                    <hr />

                    <h2 className="text-danger fw-bolder my-3 price-tag-large">{product.price.toFixed(2)} $</h2>
                    
                    <div className="mb-4">
                        <span className={`badge bg-${product.rating.rate > 4 ? 'success' : product.rating.rate > 3 ? 'warning' : 'secondary'} fs-6 me-2`}>
                            ⭐ {product.rating.rate}
                        </span>
                        <span className="text-muted">({product.rating.count} Rəy)</span>
                    </div>

                    <p className="text-dark product-description-text">{product.description}</p>
                    
                    <hr />

                    {}
                    <div className="d-grid gap-2">
                        <button className="btn btn-dark btn-lg transition-shadow">
                            🛒 Səbətə Əlavə Et
                        </button>
                    </div>
                </div>
            </div>
        </div>

        {}
        <div className="bg-dark text-light p-3 text-center footer-style mt-auto">Design by NoName &copy; 2025</div>
    </div>
  );
}

export default Product;