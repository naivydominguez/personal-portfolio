import "../styles/LoginScreen.css";

function LoginScreen({onLogin}) {
    return(
        <div className="login-screen">
            <div className="login-container">

                <div className="profile-picture"></div>
                <h2>Welcome to Naivy's World</h2>

                <div className="password-container">
                    <input type="password" placeholder="Enter password" aria-label="Password"/>
                    <button aria-label="Log in" onClick={onLogin}>➜</button>
                </div>
                <p>Password hint: hello</p>
            </div>
        </div>

    );
}

export default LoginScreen;
