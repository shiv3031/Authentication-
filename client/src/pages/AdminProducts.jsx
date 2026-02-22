import {useState, useEffect, useContext} from "react";
import axios from "axios";
import {AppContext} from "../context/AppContext.jsx";
import Menubar from "../components/Menubar.jsx";
import {toast} from "react-toastify";

const AdminProducts = () => {
    const {backendURL, userData, isLoggedIn} = useContext(AppContext);

    const [products, setProducts] = useState([]);
    const [editingProduct, setEditingProduct] = useState(null);
    const [form, setForm] = useState({
        name: "",
        description: "",
        price: "",
        stock: "",
        image: "",
        badge: "",
    });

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

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isLoggedIn || userData?.role !== "ROLE_ADMIN") {
            return toast.error("Only Admin can manage products");
        }

        try {
            if (editingProduct) {
                await axios.put(`${backendURL}/products/admin/${editingProduct.productId}`, form);
                toast.success("Product updated successfully");
            } else {
                await axios.post(`${backendURL}/products/admin`, form);
                toast.success("Product created successfully");
            }

            fetchProducts();
            setEditingProduct(null);
            setForm({name:"",description:"",price:"",stock:"",image:"",badge:""});
        } catch (err) {
            toast.error(err.response?.data?.message || "Operation failed");
        }
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setForm(product);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure?")) return;

        try {
            await axios.delete(`${backendURL}/products/admin/${id}`);
            toast.success("Deleted successfully");
            fetchProducts();
        } catch (err) {
            toast.error("Delete failed");
        }
    };


    return (
        <div className="min-vh-100 bg-light">
            <Menubar />

            <div className="container py-4">
                <h2 className="fw-bold mb-3">Admin Product Manager</h2>

                {!isLoggedIn || userData?.role !== "ROLE_ADMIN" ? (
                    <p className="text-danger fw-semibold">
                        You must be an admin to access this page.
                    </p>
                ) : (
                    <>
                        {/* Product Form */}
                        <div className="card p-4 shadow-sm mb-4">
                            <h5 className="mb-3">{editingProduct ? "Edit Product" : "Add New Product"}</h5>

                            <form onSubmit={handleSubmit} className="row g-3">
                                {["name", "description", "image", "badge"].map((field) => (
                                    <div className="col-md-6" key={field}>
                                        <label className="form-label text-capitalize">{field}</label>
                                        <input
                                            type="text"
                                            name={field}
                                            value={form[field]}
                                            onChange={handleChange}
                                            className="form-control"
                                            required
                                        />
                                    </div>
                                ))}

                                <div className="col-md-6">
                                    <label className="form-label">Price</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={form.price}
                                        onChange={handleChange}
                                        className="form-control"
                                        required
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label">Stock</label>
                                    <input
                                        type="number"
                                        name="stock"
                                        value={form.stock}
                                        onChange={handleChange}
                                        className="form-control"
                                        required
                                    />
                                </div>

                                <div className="col-12">
                                    <button className="btn btn-dark px-4 rounded-pill">
                                        {editingProduct ? "Update Product" : "Create Product"}
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Product Table */}
                        <div className="card shadow-sm p-3">
                            <h5>Products</h5>
                            <table className="table table-striped mt-3">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Price</th>
                                        <th>Stock</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                {products.map((p) => (
                                    <tr key={p.productId}>
                                        <td>{p.name}</td>
                                        <td>₹{p.price}</td>
                                        <td>{p.stock}</td>
                                        <td>
                                            <button className="btn btn-sm btn-outline-primary me-2"
                                                    onClick={() => handleEdit(p)}>
                                                Edit
                                            </button>
                                            <button className="btn btn-sm btn-outline-danger"
                                                    onClick={() => handleDelete(p.productId)}>
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default AdminProducts;
