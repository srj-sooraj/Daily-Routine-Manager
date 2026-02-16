import { useState } from "react";
import Login from "./Components/Login/Login.jsx";
import Register from "./Components/Register/Register.jsx";
import Dashboard from "./Components/Dasboard/Dasboard.jsx";
import "./App.css";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [isLogin, setIsLogin] = useState(true);

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  if (!token) {
    return isLogin ? (
      <Login setToken={setToken} switchMode={() => setIsLogin(false)} />
    ) : (
      <Register setToken={setToken} switchMode={() => setIsLogin(true)} />
    );
  }

  return <Dashboard token={token} logout={logout} />;
}

export default App;
