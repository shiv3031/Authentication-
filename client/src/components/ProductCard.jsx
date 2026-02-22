import {useContext} from "react";
import {useNavigate} from "react-router-dom";
import {AppContext} from "../context/AppContext.jsx";

const ProductCard = ({product}) => {

    const navigate = useNavigate();
    const {isLoggedIn, addToCart} = useContext(AppContext);

    return (
        <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden">

            {/* Product Image */}
            <div
                className="position-relative"
                style={{cursor: "pointer"}}
                onClick={() => navigate(`/product/${product.productId}`)}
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

            {/* Body */}
            <div className="card-body d-flex flex-column">

                <h5 className="fw-semibold">{product.name}</h5>
                <p className="text-muted small">
                    {product.description?.length > 55
                        ? product.description.substring(0, 55) + "..."
                        : product.description}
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
                        {product.stock <= 0 ? "Out of Stock" : "Add to Cart 🛒"}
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
    );
};

export default ProductCard;
