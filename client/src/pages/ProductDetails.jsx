import {useEffect, useState, useContext} from "react";
import {useParams, useNavigate} from "react-router-dom";
import axios from "axios";
import Menubar from "../components/Menubar.jsx";
import {AppContext} from "../context/AppContext.jsx";
import {toast} from "react-toastify";

const ProductDetails = () => {
    const {productId} = useParams();
    const {backendURL, addToCart} = useContext(AppContext);

    const [product, setProduct] = useState(null);
    const navigate = useNavigate();

    const fetchProduct = async () => {
        try {
            const res = await axios.get(`${backendURL}/products/${productId}`);
            setProduct(res.data);
        } catch (err) {
            toast.error("Product not found");
            navigate("/products");
        }
    };

    useEffect(() => {
        fetchProduct();
    }, [productId]);


    if (!product) return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center">
            <p>Loading product...</p>
        </div>
    );

    return (
        <div className="min-vh-100 bg-light">
            <Menubar />

            <div className="container py-5">
                <div className="row align-items-center">
                    
                    {/* Image Section */}
                    <div className="col-md-5 text-center mb-4">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="rounded shadow"
                            style={{width:"100%", maxHeight:"320px", objectFit:"cover"}}
                        />
                        {product.badge && (
                            <span className="badge bg-dark rounded-pill px-4 py-2 position-absolute">
                                {product.badge}
                            </span>
                        )}
                    </div>

                    {/* Details */}
                    <div className="col-md-7">
                        <h2 className="fw-bold">{product.name}</h2>
                        <p className="text-muted">{product.description}</p>

                        <h3 className="fw-bold text-success">
                            ₹{product.price.toLocaleString("en-IN")}
                        </h3>

                        <p className={product.stock > 0 ? "text-success" : "text-danger"}>
                            {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
                        </p>

                        <div className="d-flex gap-3 mt-3">
                            <button
                                className="btn btn-dark rounded-pill px-4"
                                disabled={product.stock <= 0}
                                onClick={() => addToCart(product)}
                            >
                                Add to Cart 
                            </button>

                            <button
                                className="btn btn-outline-secondary rounded-pill px-4"
                                onClick={() => navigate("/products")}
                            >
                                Back
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProductDetails;
