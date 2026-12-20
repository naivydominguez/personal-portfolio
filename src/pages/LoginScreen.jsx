import { useState } from "react";
import "../styles/LoginScreen.css";

function LoginScreen({onLogin}) {
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    function handlePasswordChange(event){
        setPassword(event.target.value)
        setError("")
    }
    
    function handleSubmit(event){
        event.preventDefault();
        if (!password){
            setError("Please enter a password");

        }
        else if(password === "HelloWorld"){
            onLogin()
        }
        else{
            setError("Incorrect password. Please try again");
        }
    }

    return(
        <div className="login-screen">
            <div className="login-container">

                <div className="profile-picture"></div>
                <h2>Welcome to Naivy's World</h2>

                <div className="password-container">
                    <form onSubmit={handleSubmit}>
                        <input type="password" placeholder="Enter password" aria-label="Password" onChange={handlePasswordChange} value={password}/>
                        <button type="submit" aria-label="Log in">➜</button>
                    </form>
                    
                    
                </div>
                <p>Password hint: HelloWorld</p>
                <p>Characters entered: {password.length}</p>
                {error && <p role="alert">{error}</p>}
            </div>
        </div>

    );
}

export default LoginScreen;
