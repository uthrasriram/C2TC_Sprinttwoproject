import React, { useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

const LoginWrapper = styled.div`
  display: flex;
  height: 100vh;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #89f7fe, #66a6ff);
`;

const LoginBox = styled.div`
  padding: 3rem;
  background: rgba(255,255,255,0.32);
  box-shadow: 0 8px 32px 0 rgba(31,38,135,0.37);
  border-radius: 20px;
  backdrop-filter: blur(8.5px);
  border: 1px solid rgba(255,255,255,0.18);
  min-width: 320px;
`;

function LoginPage() {
  const [email, setEmail] = useState("ifet@gmail.com");
  const [password, setPassword] = useState("123");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "ifet@gmail.com" && password === "123") {
      navigate("/home");
    } else {
      setError("Invalid credentials. Please use the default email and password.");
    }
  };

  return (
    <LoginWrapper>
      <LoginBox>
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e=>setEmail(e.target.value)}
            required
            autoComplete="username"
          /><br /><br />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e=>setPassword(e.target.value)}
            required
            autoComplete="current-password"
          /><br /><br />
          <button type="submit">Login</button>
          {error && <p style={{color:"red"}}>{error}</p>}
        </form>
        <div style={{marginTop: "0.8em", fontSize: "0.95em", color: "#555"}}>
          <div>Default Email: <b>ifet@gmail.com</b></div>
          <div>Default Password: <b>123</b></div>
        </div>
      </LoginBox>
    </LoginWrapper>
  );
}
export default LoginPage;