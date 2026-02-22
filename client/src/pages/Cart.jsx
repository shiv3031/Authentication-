import {useContext} from "react";
import Menubar from "../components/Menubar.jsx";
import {AppContext} from "../context/AppContext.jsx";

const Cart = () => {
    const {cart, removeFromCart, updateQuantity} = useContext(AppContext);

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    return (
        <div className="min-vh-100 bg-light">
            <Menubar />

            <div className="container py-4">
                <h2 className="fw-bold mb-3">Your Cart</h2>

                {cart.length === 0 ? (
                    <p className="text-muted">Your cart is empty.</p>
                ) : (
                    <div className="card p-4 shadow-sm">
                        <table className="table">
                            <thead>
                            <tr>
                                <th>Product</th>
                                <th>Qty</th>
                                <th>Price</th>
                                <th>Total</th>
                                <th></th>
                            </tr>
                            </thead>
                            <tbody>
                            {cart.map(item => (
                                <tr key={item.productId}>
                                    <td>{item.name}</td>
                                    <td>
                                        <input
                                            type="number"
                                            value={item.qty}
                                            min={1}
                                            className="form-control"
                                            style={{width: "70px"}}
                                            onChange={(e) => updateQuantity(item.productId, Number(e.target.value))}
                                        />
                                    </td>
                                    <td>₹{item.price}</td>
                                    <td>₹{item.price * item.qty}</td>
                                    <td>
                                        <button
                                            className="btn btn-sm btn-danger"
                                            onClick={() => removeFromCart(item.productId)}
                                        >
                                            Remove
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>

                        <h4 className="text-end">Grand Total: ₹{total}</h4>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;

