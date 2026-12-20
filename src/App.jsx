import { useState } from "react";
import "./App.css";
import LoginScreen from "./pages/LoginScreen";
import Desktop from "./pages/Desktop";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function handleLogin(){
    setIsLoggedIn(true);
  }

  return <div>{isLoggedIn ? <Desktop /> : <LoginScreen onLogin={handleLogin}/> }</div>;
}

export default App;
