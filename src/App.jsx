import { useState } from "react";
import "./App.css";
import LoginScreen from "./pages/LoginScreen";
import Desktop from "./pages/Desktop";

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      {isLoggedIn ? <Desktop /> : <LoginScreen/>}
    </div>
  );
}

export default App;
