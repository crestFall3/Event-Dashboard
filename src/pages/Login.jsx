import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css"
export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault();

        // Fake credential check
        if (email==="ewajenrola@gmail.com" && password==="classic") {
            localStorage.setItem("auth", "true");
            navigate("/", {replace: true});
        } else{
            setError("Invalid email or password");
        }
    }

    return (
        <div className="login-page">
            <h2>Login</h2>

            <form onSubmit={handleSubmit}>
                <input 
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => {setEmail(e.target.value)}}
                    required
                />

                <input 
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => {setPassword(e.target.value)}}
                    required
                />

                {error && <p className="error">{error}</p>}   

                <button type="submit">Sign in</button>
            </form>
        </div>
    )
}