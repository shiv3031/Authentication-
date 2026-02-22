
import {useContext, useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import axios from "axios";
import Menubar from "../components/Menubar.jsx";
import {AppContext} from "../context/AppContext.jsx";
import {toast} from "react-toastify";

const Products = () => {
    const navigate = useNavigate();
    const {backendURL, isLoggedIn, addToCart} = useContext(AppContext);

    const [products, setProducts] = useState([]);

    const fetchProducts = async () => {
        try {
            const res = await axios.get(`${backendURL}/products`);
            setProducts(res.data);
        } catch (err) {
            toast.error("Failed to load products");
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div className="min-vh-100 d-flex flex-column bg-light">
            <Menubar />

            <header className="container mt-4">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2">
                    <div>
                        <h2 className="fw-bold mb-1">Products</h2>
                        <p className="text-muted mb-0">
                            Explore and shop your favorite items.
                        </p>
                    </div>

                    {isLoggedIn && (
                        <button
                            className="btn btn-outline-dark rounded-pill px-4"
                            onClick={() => navigate("/cart")}
                        >
                            View Cart 
                        </button>
                    )}
                </div>
            </header>

            <main className="container my-4 flex-grow-1">
                <div className="row g-4">
                    {products.map((product) => (
                        <div
                            key={product.productId}
                            className="col-12 col-sm-6 col-lg-3"
                        >
                            <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden">

                                {/* Image Section */}
                                <div
                                    className="position-relative"
                                    onClick={() => navigate(`/product/${product.productId}`)}
                                    style={{cursor: "pointer"}}
                                >
                                    <img
                                        src={product.image}
                                        className="card-img-top"
                                        alt={product.name}
                                        style={{objectFit: "cover", height: "200px"}}
                                    />

                                    {product.badge && (
                                        <span className="badge bg-dark position-absolute top-0 m-2 rounded-pill px-3 py-1">
                                            {product.badge}
                                        </span>
                                    )}
                                </div>

                                {/* Details Section */}
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title fw-semibold">
                                        {product.name}
                                    </h5>
                                    <p className="text-muted small">
                                        {product.description?.substring(0, 50)}...
                                    </p>

                                    <div className="mt-auto">
                                        <h5 className="fw-bold">₹{product.price.toLocaleString("en-IN")}</h5>

                                        <button
                                            className="btn btn-dark rounded-pill w-100 mt-2"
                                            disabled={product.stock <= 0}
                                            onClick={() =>
                                                isLoggedIn
                                                    ? addToCart(product)
                                                    : navigate("/login")
                                            }
                                        >
                                            {product.stock <= 0 ? "Out of Stock" : "Add to Cart "}
                                        </button>

                                        <button
                                            className="btn btn-outline-secondary rounded-pill w-100 mt-2"
                                            onClick={() => navigate(`/product/${product.productId}`)}
                                        >
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {products.length === 0 && (
                        <p className="text-center text-muted py-5 fs-5">
                            No products available.
                        </p>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Products;
