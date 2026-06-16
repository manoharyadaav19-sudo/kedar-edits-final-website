"use client";

import { useState } from "react";
import { auth, googleProvider } from "../firebase";
import { 
    signInWithPopup,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
} from "firebase/auth";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleGoogleLogin = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);

    window.location.href = "/";
  } catch (error) {
    alert(error.message);
  }
};
const handleSubmit = async () => {
  try {
    if (isLogin) {
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
    } else {
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
    }

    window.location.href = "/";
  } catch (error) {
    alert(error.message);
  }
};


  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fa",
      }}
    >
      <div
        style={{
          width: "450px",
          background: "white",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "36px",
            fontWeight: "bold",
            marginBottom: "25px",
          }}
        >
          Kedar Edits
        </h1>

        {/* Login / Signup Tabs */}
        <div
          style={{
            display: "flex",
            marginBottom: "20px",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          <button
            onClick={() => setIsLogin(true)}
            style={{
              flex: 1,
              padding: "12px",
              border: "none",
              cursor: "pointer",
              background: isLogin ? "#22c55e" : "#e5e7eb",
              color: isLogin ? "white" : "black",
              fontWeight: "bold",
            }}
          >
            Login
          </button>

          <button
            onClick={() => setIsLogin(false)}
            style={{
              flex: 1,
              padding: "12px",
              border: "none",
              cursor: "pointer",
              background: !isLogin ? "#22c55e" : "#e5e7eb",
              color: !isLogin ? "white" : "black",
              fontWeight: "bold",
            }}
          >
            Sign Up
          </button>
        </div>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            marginBottom: "15px",
            border: "2px solid #ddd",
            borderRadius: "10px",
            fontSize: "16px",
            boxSizing: "border-box",
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            marginBottom: "20px",
            border: "2px solid #ddd",
            borderRadius: "10px",
            fontSize: "16px",
            boxSizing: "border-box",
          }}
        />

        <button
            onClick={handleSubmit}
          style={{
            width: "100%",
            padding: "15px",
            background: "#22c55e",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer",
            marginBottom: "10px",
          }}
        >
          {isLogin ? "Login" : "Create Account"}
        </button>

        <button
            onClick={handleGoogleLogin}
          style={{
            width: "100%",
            padding: "15px",
            background: "white",
            border: "2px solid #ddd",
            borderRadius: "10px",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Continue with Google
        </button>
      </div>
    </div>
  );
}