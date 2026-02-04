import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./login.css"
export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("")

    const handleLogin = (e) => {
        e.preventDefault();

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(
            (u) => u.email === email && u.password === password
        );

        if (!user) {
            setError("Invalid credentials");
            return;
        }

        localStorage.setItem("auth", "true");
        localStorage.setItem("userProfile", JSON.stringify(user));
        navigate("/");
    };

    return (
        <div className="login-page">
            <h1>EventDash</h1>
            <h2>Login</h2>

            <form onSubmit={handleLogin}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value) }}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value) }}
                    required
                />

                {error && <p className="error">{error}</p>}

                <button type="submit">Sign in</button>
                <p>
                    Don't have an account? <Link to="/signup">Sign up</Link>
                </p>

            </form>
        </div>
    )
}