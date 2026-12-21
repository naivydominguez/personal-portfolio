import { useState, useEffect } from "react";
import "./App.css";
import LoginScreen from "./pages/LoginScreen";
import Desktop from "./pages/Desktop";
import WelcomeScreen from "./pages/WelcomeScreen";

function App() {
  const [screen, setScreen] = useState("login");

  useEffect(() => {
    if (screen !== "welcome") {
      return;
    }

    const timer = setTimeout(() => {
      setScreen("desktop");
    }, 2500);

    return () => {
      clearTimeout(timer);
    };
  }, [screen]);

  function handleLogin() {
    setScreen("welcome");
  }

  if (screen === "login") {
    return <LoginScreen onLogin={handleLogin} />;
  }

  if (screen === "welcome") {
    return <WelcomeScreen />;
  }

  return <Desktop />;
}

export default App;
