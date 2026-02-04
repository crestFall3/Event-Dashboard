import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./signup.css"

/**
 * Signup page component
 * @returns {JSX.Element} Signup page component
 */
export default function Signup() {
    /**
     * States for the signup form
     */
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [name, setName] = useState("")
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    /**
     * Handles the signup form submission
     * @param {Event} e - Form submission event
     */
    const handleSignup = (e) => {
        e.preventDefault();

        const users = JSON.parse(localStorage.getItem("users")) || [];

        /**
         * Checks if a user with the same email already exists
         */
        const userExists = users.some((u) => u.email === email);
        if (userExists) {
            setError("User already exists");
            return;
        }

        /**
         * Checks if the passwords match
         */

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }


        /**
         * Creates a new user object and adds it to the users array
         */
        const newUser = { name, email, password };
        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));
        localStorage.setItem("userProfile", JSON.stringify(newUser))

        navigate("/login");
    }

    return (
        <div className="signup-page">
            <h2>Sign Up</h2>

            {error && <p className="error">{error}</p>}

            <form onSubmit={handleSignup}>
                <input
                    type="text"
                    placeholder="What's your username?"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />

                <button type="submit">Create account</button>
            </form>
        </div>
    );
}