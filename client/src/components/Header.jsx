import { assets } from "../assets/assets.js";
import { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";
import { useNavigate } from "react-router-dom";

const Header = () => {
    const { userData, isLoggedIn } = useContext(AppContext);
    const navigate = useNavigate();

    return (
        <div
            className="text-center d-flex flex-column align-items-center justify-content-center py-5 px-3"
            style={{ minHeight: "80vh" }}
        >
            <img src={assets.header} alt="header" width={140} className="mb-4" />

            <h5 className="fw-semibold">
                Hey {userData ? userData.name : "Guest"} 
            </h5>

            <h1 className="fw-bold display-5 mb-3">
                Your Smart Shopping Starts Here 
            </h1>

            <p className="text-muted fs-5 mb-4" style={{ maxWidth: "550px" }}>
                Explore products, add them to your cart, and enjoy a smooth shopping experience.
                Whether you're browsing or buying — we've got you covered.
            </p>

            <div className="d-flex gap-3">
                <button
                    className="btn btn-dark rounded-pill px-4 py-2"
                    onClick={() => navigate("/products")}
                >
                    Shop Products 
                </button>

                {!isLoggedIn ? (
                    <button
                        className="btn btn-outline-dark rounded-pill px-4 py-2"
                        onClick={() => navigate("/login")}
                    >
                        Login to Continue
                    </button>
                ) : (
                    <button
                        className="btn btn-outline-dark rounded-pill px-4 py-2"
                        onClick={() => navigate("/cart")}
                    >
                        View Cart 
                    </button>
                )}
            </div>
        </div>
    );
};

export default Header;
