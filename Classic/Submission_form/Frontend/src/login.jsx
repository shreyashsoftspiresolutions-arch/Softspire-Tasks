import { useState } from "react";
import axios from "axios";

function Login({switchPage}) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {

        try {

            const response = await axios.post(
                "http://localhost:5000/login",
                {
                    email,
                    password
                }
            );

            console.log(response.data);

            alert(response.data.message);

        } catch (error) {

            console.log(error.response.data);

            alert(error.response.data.message);

        }

    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <form className="login" autoComplete="off">
                    <h1>Login</h1>
                    <label htmlFor="email">
                        Enter Your Existing Email
                    </label>
                    <br />
                    <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="off"
                        required
                    />
                    <br /><br />
                    <label htmlFor="password">Enter Passoword</label>
                    <br />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="new-password"
                        required
                        
                    />
                    <br /><br />
                    <button type="button" onClick={handleLogin}>
                        Login
                    </button>

                    <p>
                        Don't have an account?
                        <button
                            className="link-btn"
                            onClick={switchPage}
                        >
                            Register
                        </button>
                    </p>
                </form>
            </div>
        </div>
    );
}

export default Login;