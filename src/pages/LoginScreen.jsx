import { useState } from "react";
import "../styles/LoginScreen.css";

function LoginScreen({ onLogin }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showHint, setShowHint] = useState(false);

  function handlePasswordChange(event) {
    setPassword(event.target.value);
    setError("");
    setShowHint(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!password) {
      setError("Please enter a password");
    } else if (password === "HelloWorld") {
      onLogin();
    } else {
      setError("The password is incorrect. Please try again");
    }
  }

  function handleToggleHint() {
    setShowHint((previous) => !previous);
  }

  return (
    <div className="login-screen">
      <div className="login-container">
        <div className="profile-picture"></div>
        <h2>Naivy Dominguez</h2>

        <div className="password-container">
          <form onSubmit={handleSubmit}>
            <button
              type="button"
              className="hint-button"
              aria-label="Password hint"
              aria-expanded={showHint}
              onClick={handleToggleHint}
            >
              {" "}
              ?
            </button>
            <input
              type="password"
              placeholder="Enter password"
              aria-label="Password"
              onChange={handlePasswordChange}
              value={password}
            />
            <button type="submit" aria-label="Log in">
              ➜
            </button>
          </form>
        </div>
        {showHint && <p>Password hint: HelloWorld</p>}
        {error && <p role="alert">{error}</p>}
      </div>
    </div>
  );
}

export default LoginScreen;
