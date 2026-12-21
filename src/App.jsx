import { useState, useEffect } from "react";
import "./App.css";
import LoginScreen from "./pages/LoginScreen";
import Desktop from "./pages/Desktop";
import WelcomeScreen from "./pages/WelcomeScreen";
import startupSound from "./assets/sounds/Morning-Light.mp3"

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

  function playStartupSound(){
    const audio = new Audio(startupSound);

    audio.volume = 0.4;
    audio.play().catch((error) => {
        console.error("Audio playback failed:", error);
    });
  }

  function handleLogin() {
    playStartupSound();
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
