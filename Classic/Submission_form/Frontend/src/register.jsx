import { useState } from "react";
import axios from "axios";

function Register({switchPage}) {
    const [fullname, setFullname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const handleRegister = async () => {

        try {

            const response = await axios.post(
                "http://localhost:5000/register",
                {
                    fullname,
                    email,
                    password
                }
            );

            console.log(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <form class="register" autoComplete="off">
                    <h1>Register Page</h1>
                    <label htmlFor="text">
                        Enter Your Name
                    </label>
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={fullname}
                        onChange={(e) => setFullname(e.target.value)}
                        required
                    />

                    <br /><br />
                    <label htmlFor="email">
                        Enter Your Email
                    </label>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="off"
                        required
                    />

                    <br /><br />
                    <label htmlFor="password">
                        Enter Your Password
                    </label>
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="new-password"
                        required
                    />

                    <br /><br />

                    <button onClick={handleRegister}>
                        Register
                    </button>

                    <p>
                        Already have an account?
                        <button
                            className="link-btn"
                            onClick={switchPage}
                        >
                            Login
                        </button>
                    </p>
                </form>
            </div>
        </div>
    );

}

export default Register;