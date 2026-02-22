import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext.jsx";

const Menubar = () => {
    const navigate = useNavigate();
    const { isLoggedIn, setIsLoggedIn, userData } = useContext(AppContext);

    const handleLogout = () => {
        setIsLoggedIn(false);
        localStorage.removeItem("authToken");
        localStorage.removeItem("cart");
        navigate("/login");
    };

    return (
        <nav className="w-100 d-flex justify-content-between align-items-center px-4 py-3 shadow-sm bg-white">
            
            {/* Logo */}
            <div
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/")}
            >
                <h4 className="fw-bold text-dark mb-0">Authify Store </h4>
            </div>

            {/* Menu Items */}
            <div className="d-flex align-items-center gap-4">

                {/* Home */}
                <span
                    className="text-dark fw-semibold"
                    style={{ cursor: "pointer" }}
                    onClick={() => navigate("/")}
                >
                    Home
                </span>

                {/* Products */}
                <span
                    className="text-dark fw-semibold"
                    style={{ cursor: "pointer" }}
                    onClick={() => navigate("/products")}
                >
                    Products
                </span>

                {/* Cart */}
                <span
                    className="text-dark fw-semibold"
                    style={{ cursor: "pointer" }}
                    onClick={() => navigate("/cart")}
                >
                    Cart 
                </span>

                {/* Admin Panel (only for ROLE_ADMIN) */}
                {userData?.role === "ROLE_ADMIN" && (
                    <span
                        className="text-danger fw-semibold"
                        style={{ cursor: "pointer" }}
                        onClick={() => navigate("/admin/products")}
                    >
                        Admin Panel 
                    </span>
                )}

                {/* Auth Buttons */}
                {isLoggedIn ? (
                    <button
                        className="btn btn-dark rounded-pill px-3"
                        onClick={handleLogout}
                    >
                        Logout <i className="bi bi-box-arrow-right ms-2"></i>
                    </button>
                ) : (
                    <button
                        className="btn btn-outline-dark rounded-pill px-3"
                        onClick={() => navigate("/login")}
                    >
                        Login <i className="bi bi-arrow-right ms-2"></i>
                    </button>
                )}
            </div>
        </nav>
    );
};

export default Menubar;
