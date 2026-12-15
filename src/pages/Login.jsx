import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/pages.css";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import useAuth from "../hooks/useAuth";

function Login() {
    const navigate = useNavigate();
    const { user, logout, loading } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);
    const [message, setMessage] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    try {
        const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        setMessage("Welcome back, " + userCredential.user.email + "!");
        navigate("/cart");
    } catch {
        setMessage("Invalid email or password.");
    }
}


    return (
        <div className="Login-page">

            <div className="top-message">
                Free artisan gift packaging on orders over $80
            </div>

            <nav className="navbar">
                <h2>Craftique</h2>

                <div>
                    <Link to="/login">Home</Link>
                    <a href="#">Shop</a>
                    <a href="#">Curated Pieces</a>
                    <Link to="/checkout">Checkout</Link>
                    <Link to="/login">Account</Link>
                </div>
            </nav>

            <div className="login-content">

                <div className="welcome-section">

                    <div className="hero-image">
                        <h1>Welcome to Craftique</h1>
                        <h2>Timeless Handmade Beauty</h2>

                        <p>
                            Discover unique, handcrafted pieces
                            that bring warmth to your home.
                        </p>
                    </div>
                      <div className="craftique-circle">
    <p>THE CRAFTIQUE CIRCLE</p>

    <h2>The Craftique Circle</h2>

    <p>
        As a Craftique Circle member, cherish early batch access,
        direct correspondence with our master artisans, and
        carbon-neutral packaging on every delivery.
    </p>

    <div className="circle-benefits">
        <div>
            <h3>Priority Batches</h3>
            <p>Early access to new handmade collections.</p>
        </div>

        <div>
            <h3>Carbon Neutral</h3>
            <p>Eco-friendly packaging on every delivery.</p>
        </div>

        <div>
            <h3>Makers Notes</h3>
            <p>Personal stories and notes from our artisans.</p>
        </div>

        <div>
            <h3>Guaranteed Authenticity</h3>
            <p>Every piece is genuinely handmade.</p>
        </div>
    </div>
</div>
                    <div className="benefits">
                        <h2>Why Shop with Craftique</h2>
                        <p>Free Shipping</p>
                        <p>Easy Returns</p>
                    </div>

                </div>

                <div className="login-container">

                    <p>ATELIER ACCESS GATE</p>

                    <h1 className="font-bold">Sign In to Craftique</h1>

                    <p>Welcome back to your collection</p>

                    <form onSubmit={handleLogin}>

                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <label className="remember-label">
                            <input
                                type="checkbox"
                                checked={remember}
                                onChange={(e) => setRemember(e.target.checked)}
                            />
                            Remember this device
                        </label>

                        <button type="submit">
                            Sign In
                        </button>

                    </form>
                    {!loading && user && (
  <div>
    <p>Welcome back, {user.email}!</p>
    <button type="button" onClick={logout}>
      Sign Out
    </button>
  </div>
)}

                    {message !== "" && (
    <p className="login-message">{message}</p>
)}

                <p>OR CONNECT WITH</p>

                    <button type="button">
                        Continue with Google
                    </button>

                    <button type="button">
                        Continue with Apple
                    </button>

                    <p className="register-link">
                        Don't have an account?
                        <Link to="/register"> Create Account</Link>
                    </p>

                </div>

            </div>
           
        <div className="curated-section">

    
    
    <div className="curated-text">
        <p className="curated-label">OUR PHILOSOPHY</p>

        <h2>Curated by Hand, Cherished for Generations</h2>

        <p>
            From unglazed terracotta to hand-spun raw linen,
            explore how our makers shape slow luxury from raw
            earth and natural pigments.
        </p>

        <button>Learn More</button>
    </div>

</div>
            <div className="guarantee">
                <h2>Crafted by Hand. Cherished for Generations</h2>
                <p>Earth First | Fair Atelier Wages | Slow Transit</p>
            </div>

            <footer className="main-footer">

    <div className="newsletter">
        <h2>Craftique</h2>

        <h3>Join our Slow Living Circle</h3>

        <p>
            Receive intimate seasonal dispatches, private studio previews,
            and conversations with independent ceramicists and weavers.
        </p>

        <input
            type="email"
            placeholder="Enter your email address"
        />

        <button>Subscribe</button>

        <p>
            Minor impact packaging & carbon-neutral transport
        </p>

        <p>
            © 1% For The Planet Member • B Corp Certified Studio Network
        </p>
    </div>

    <div className="footer-column">
        <h3>ATELIER SHOP</h3>
        <p>Ceramics & Stoneware</p>
        <p>Botanical Wax Candles</p>
        <p>Turned Woodwork</p>
        <p>Limited Studio Batches</p>
    </div>

    <div className="footer-column">
        <h3>OUR WORLD</h3>
        <p>Our Story</p>
        <p>The Artisans</p>
        <p>Ethical Sourcing</p>
        <p>Sustainability Charter</p>
        <p>Studio Visits</p>
    </div>

    <div className="footer-column">
        <h3>CUSTOMER CARE</h3>
        <p>Shopping Cart</p>
        <p>Checkout & Delivery</p>
        <p>Accounts</p>
        <p>Shipping & Deliveries</p>
        <p>Slow Returns Policy</p>
    </div>

    <div className="footer-bottom">
        © 2024 Craftique Handmade Goods.
    </div>

</footer>

        </div>
    );
}

export default Login;