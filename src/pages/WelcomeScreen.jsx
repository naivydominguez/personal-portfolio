import "../styles/WelcomeScreen.css";

function WelcomeScreen() {
  return (
    <div className="welcome-screen">
      <div className="welcome-content" role="status">
        <div className="spinner" aria-hidden="true"></div>
        <span>Welcome</span>
      </div>
    </div>
  );
}

export default WelcomeScreen;
